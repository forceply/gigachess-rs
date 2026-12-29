//! Public black-box API benchmark. No comparator implementation source.
use gigachess::{
    replay::{foundation::ValidatedReplayStart, Flow},
    san, Board, Move,
};
use shakmaty::{
    fen::Fen, san::SanPlus, uci::UciMove, zobrist::Zobrist64, Chess, EnPassantMode, Position,
};
use std::{
    fs,
    io::{BufWriter, Write},
    time::Instant,
};

struct Corpus {
    words: Vec<u16>,
    starts: Vec<usize>,
}
impl Corpus {
    fn load(path: &str) -> Self {
        let b = fs::read(path).unwrap();
        let mut at = 0;
        let mut words = Vec::with_capacity(b.len() / 2);
        let mut starts = vec![0];
        while at < b.len() {
            let n = u32::from_le_bytes(b[at..at + 4].try_into().unwrap()) as usize;
            at += 4;
            let end = at.checked_add(n * 2).unwrap();
            for w in b[at..end].chunks_exact(2) {
                words.push(u16::from_le_bytes(w.try_into().unwrap()));
            }
            at = end;
            starts.push(words.len());
        }
        Self { words, starts }
    }
    fn games(&self) -> impl Iterator<Item = &[u16]> {
        self.starts.windows(2).map(|w| &self.words[w[0]..w[1]])
    }
    fn n(&self) -> usize {
        self.starts.len() - 1
    }
}
fn peer_move(b: &Chess, w: u16) -> shakmaty::Move {
    let m = Move::from_word(w);
    let promotion = m.promotion().map(|r| match r {
        gigachess::Role::Knight => shakmaty::Role::Knight,
        gigachess::Role::Bishop => shakmaty::Role::Bishop,
        gigachess::Role::Rook => shakmaty::Role::Rook,
        gigachess::Role::Queen => shakmaty::Role::Queen,
        _ => unreachable!(),
    });
    UciMove::Normal {
        from: shakmaty::Square::new(m.from().index() as u32),
        to: shakmaty::Square::new(m.to().index() as u32),
        promotion,
    }
    .to_move(b)
    .unwrap()
}
fn hash(b: &Chess) -> u64 {
    b.zobrist_hash::<Zobrist64>(EnPassantMode::PseudoLegal).0
}
fn obs(b: &Board) -> (u64, u64) {
    (b.zobrist(), b.checkers_bb())
}
fn peer_obs(b: &Chess) -> (u64, u64) {
    (hash(b), b.checkers().0)
}
fn fold(v: &mut u64, (k, c): (u64, u64)) {
    *v = v
        .rotate_left(7)
        .wrapping_mul(0x9e3779b97f4a7c15)
        .wrapping_add(k)
        ^ c
}
fn digest_endpoint(v: &mut u64, b: &Board) {
    fold(v, obs(b))
}
fn assert_exact(g: &Board, s: &Chess) {
    assert_eq!(obs(g), peer_obs(s));
    let f = Fen::from_position(s, EnPassantMode::Always).to_string();
    assert_eq!(g.to_fen(), f);
}
fn prepare(c: &Corpus, out: &str) {
    let mut writer = BufWriter::new(fs::File::create(out).unwrap());
    let mut total = 0;
    let mut state_digest = 0u64;
    let mut last = 0u64;
    for (i, words) in c.games().enumerate() {
        let mut g = Board::startpos();
        let mut s = Chess::default();
        assert_exact(&g, &s);
        for (j, &w) in words.iter().enumerate() {
            let gm = Move::from_word(w);
            let sm = peer_move(&s, w);
            let text = san::move_to_san(&g, gm).unwrap();
            let peer = SanPlus::from_move(s.clone(), sm).to_string();
            assert_eq!(text.as_str(), peer, "game {i} ply {j}");
            assert_eq!(san::san_to_move(&g, &peer), Some(gm));
            assert_eq!(
                peer.parse::<SanPlus>().unwrap().san.to_move(&s).unwrap(),
                sm
            );
            if j > 0 {
                writer.write_all(b" ").unwrap();
            }
            writer.write_all(peer.as_bytes()).unwrap();
            g.play(gm).unwrap();
            s.play_unchecked(sm);
            assert_eq!(obs(&g), peer_obs(&s), "game {i} ply {j}");
            fold(&mut state_digest, obs(&g));
            total += 1;
        }
        assert_exact(&g, &s);
        digest_endpoint(&mut last, &g);
        writer.write_all(b"\n").unwrap();
    }
    writer.flush().unwrap();
    println!("{{\"games\":{},\"plies\":{},\"full_observation_digest\":\"{:016x}\",\"endpoint_digest\":\"{:016x}\"}}",c.n(),total,state_digest,last);
}
fn run(c: &Corpus, santext: &str, arm: &str, lane: &str) -> (u64, u64) {
    let mut digest = 0u64;
    let mut fallback = 0u64;
    match (arm, lane) {
        ("giga", "packed") => {
            for words in c.games() {
                let mut b = Board::startpos();
                for &w in words {
                    b.play(Move::from_word(w)).unwrap();
                }
                fold(&mut digest, obs(&b));
            }
        }
        ("giga-cert", "packed") => {
            let st = Board::startpos();
            let v = ValidatedReplayStart::new(&st).unwrap();
            let dir = v.prepare_directory();
            for words in c.games() {
                let cert = v.certify_words_independent(words, false).unwrap();
                let mut b = cert
                    .replay_positions_prepared_directory(&dir, |_, _| Flow::Continue)
                    .unwrap();
                b.refresh_caches().unwrap();
                fold(&mut digest, obs(&b));
            }
        }
        ("shakmaty", "packed") => {
            for words in c.games() {
                let mut b = Chess::default();
                for &w in words {
                    let m = peer_move(&b, w);
                    b.play_unchecked(m);
                }
                fold(&mut digest, peer_obs(&b));
            }
        }
        ("giga", "san") => {
            for line in santext.lines() {
                let mut b = Board::startpos();
                for t in line.split_ascii_whitespace() {
                    let m = san::san_to_move(&b, t).unwrap();
                    b.make_move_unchecked(m);
                }
                fold(&mut digest, obs(&b));
            }
        }
        ("shakmaty", "san") => {
            for line in santext.lines() {
                let mut b = Chess::default();
                for t in line.split_ascii_whitespace() {
                    let m = t.parse::<SanPlus>().unwrap().san.to_move(&b).unwrap();
                    b.play_unchecked(m);
                }
                fold(&mut digest, peer_obs(&b));
            }
        }
        ("giga", "observed") => {
            for words in c.games() {
                let mut b = Board::startpos();
                for &w in words {
                    b.play(Move::from_word(w)).unwrap();
                    fold(&mut digest, obs(&b));
                }
            }
        }
        ("shakmaty", "observed") => {
            for words in c.games() {
                let mut b = Chess::default();
                let mut h = b.zobrist_hash::<Zobrist64>(EnPassantMode::PseudoLegal);
                for &w in words {
                    let m = peer_move(&b, w);
                    let next = b.update_zobrist_hash(h, m, EnPassantMode::PseudoLegal);
                    b.play_unchecked(m);
                    h = next.unwrap_or_else(|| {
                        fallback += 1;
                        b.zobrist_hash::<Zobrist64>(EnPassantMode::PseudoLegal)
                    });
                    fold(&mut digest, (h.0, b.checkers().0));
                }
            }
        }
        _ => panic!("unknown arm/lane"),
    }
    (digest, fallback)
}
fn main() {
    let a: Vec<_> = std::env::args().collect();
    assert!(a.len() >= 4);
    let c = Corpus::load(&a[2]);
    if a[1] == "prepare" {
        prepare(&c, &a[3]);
        return;
    }
    assert_eq!(a.len(), 7, "run packed_file san_file peer lane repetitions");
    assert_eq!(a[1], "run");
    let santext = if a[5] == "san" {
        fs::read_to_string(&a[3]).unwrap()
    } else {
        String::new()
    };
    if a[5] == "san" {
        assert_eq!(santext.lines().count(), c.n());
        assert_eq!(santext.split_ascii_whitespace().count(), c.words.len());
    }
    let reps: usize = a[6].parse().unwrap();
    assert!(reps > 0);
    let mut durations = vec![];
    let mut expected = None;
    let mut fallback = 0;
    for _ in 0..reps {
        let start = Instant::now();
        let result = run(&c, &santext, &a[4], &a[5]);
        let elapsed = start.elapsed().as_nanos();
        if let Some(e) = expected {
            assert_eq!(result, e);
        }
        expected = Some(result);
        durations.push(elapsed);
        fallback = result.1;
    }
    let ds = durations
        .iter()
        .map(|x| x.to_string())
        .collect::<Vec<_>>()
        .join(",");
    println!("{{\"arm\":\"{}\",\"lane\":\"{}\",\"games\":{},\"plies\":{},\"times_ns\":[{}],\"digest\":\"{:016x}\",\"hash_fallbacks\":{}}}",a[4],a[5],c.n(),c.words.len(),ds,expected.unwrap().0,fallback);
}
