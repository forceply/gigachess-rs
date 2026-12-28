// SPDX-License-Identifier: MIT
// Focused native replay profile: exact same real games, no parser or allocation
// in timed loops; separate legality and per-ply cache consumption obligations.
use gigachess::{Board, Move};
use std::{hint::black_box, time::Instant};

fn games() -> Vec<Vec<Move>> {
    include_str!("../benchmarks/competitive/data/lichess-2013-01-first300.uci")
        .lines()
        .map(|line| {
            let mut b = Board::startpos();
            line.split_ascii_whitespace().map(|token| {
                let m = b.legal_moves().into_iter().find(|m| {
                    let t = m.to_uci_string();
                    let normalized = if m.from()==b.king_square(b.turn()) {
                        match t.as_str() {
                            "e1h1" => "e1g1",
                            "e1a1" => "e1c1",
                            "e8h8" => "e8g8",
                            "e8a8" => "e8c8",
                            _ => &t,
                        }
                    } else { &t };
                    token == normalized
                }).expect("corpus move");
                b.play(m).unwrap();
                m
            }).collect()
        }).collect()
}

#[inline(never)]
fn replay<const CHECKED: bool, const OBSERVED: bool>(games: &[Vec<Move>]) -> u64 {
    let mut digest = 0u64;
    for game in black_box(games) {
        let mut b = Board::startpos();
        for &m in game {
            if CHECKED { b.play(black_box(m)).unwrap(); }
            else { b.make_move_unchecked(black_box(m)); }
            if OBSERVED { digest=digest.wrapping_add(b.zobrist() ^ b.checkers_bb()); }
        }
        black_box(b);
        digest=digest.wrapping_add(b.zobrist() ^ b.checkers_bb());
    }
    digest
}

fn main() {
    let games = games();
    assert_eq!(games.len(), 300);
    assert_eq!(games.iter().map(Vec::len).sum::<usize>(), 18_954);
    // Verify every cache and exact wire state before measuring (not in hot loop).
    for game in &games {
        let mut a=Board::startpos();
        let mut b=a;
        for &m in game {
            a.play(m).unwrap();
            b.make_move_unchecked(m);
            assert_eq!(a.to_board96().unwrap(),b.to_board96().unwrap());
        }
    }
    let args: Vec<_>=std::env::args().collect();
    let rounds=args.get(2).map(|s|s.parse::<usize>().unwrap()).unwrap_or(150);
    let mode=args.get(1).map(String::as_str).unwrap_or("trusted");
    let run=match mode {
        "trusted"=>replay::<false,false>,
        "checked"=>replay::<true,false>,
        "observed"=>replay::<false,true>,
        _=>panic!("invalid mode"),
    };
    let expected=run(&games);
    let start=Instant::now();
    for _ in 0..rounds { assert_eq!(black_box(run(&games)),expected); }
    println!("{}\t{}\t{}\t{}",mode,rounds,expected,start.elapsed().as_nanos());
}
