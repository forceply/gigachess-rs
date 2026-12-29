use cbvault::bridge::{for_each_range, Database, GameRef, GameSink};
use std::{
    fs::File,
    io::{BufWriter, Write},
};
struct Output {
    out: BufWriter<File>,
    games: u64,
    plies: u64,
}
impl GameSink for Output {
    fn game(&mut self, g: GameRef<'_>) {
        assert_eq!(u64::from(g.id), self.games + 1, "no skipped records");
        assert!(
            g.start_fen.is_none() && !g.start_chess960,
            "this fixed standard corpus must have ordinary starts"
        );
        self.out
            .write_all(&(u32::try_from(g.moves.len()).unwrap()).to_le_bytes())
            .unwrap();
        for &w in g.moves {
            assert_ne!(w, 0xffff, "no analysis/null moves in real mainline fixture");
            self.out.write_all(&w.to_le_bytes()).unwrap();
        }
        self.games += 1;
        self.plies += g.moves.len() as u64;
    }
    fn failed(&mut self, id: u32, err: &cbvault::bridge::Error) {
        panic!("record {id}: {err}")
    }
}
fn main() {
    let a: Vec<_> = std::env::args().collect();
    assert_eq!(a.len(), 3);
    let db = Database::open(&a[1]).unwrap();
    assert_eq!(db.records(), 1_000_000);
    let mut o = Output {
        out: BufWriter::new(File::create(&a[2]).unwrap()),
        games: 0,
        plies: 0,
    };
    let report = for_each_range(&db, 1, 1_000_000, &mut o).unwrap();
    o.out.flush().unwrap();
    assert_eq!(o.games, 1_000_000);
    assert_eq!(o.plies, 66_636_922);
    assert_eq!(report.games, 1_000_000);
    println!("games={} plies={}", o.games, o.plies);
}
