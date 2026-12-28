// SPDX-License-Identifier: MIT
// Separate diagnostic lane: exact native Board clone batch with fixed
// cache-line placement. Original comparative harness is not altered.
use gigachess::{fen::parse_fen_with_variant, Board, Variant};
use std::{hint::black_box as bb, time::Instant};
const POS: [(&str, &str, u64); 6] = [
    (
        "start",
        "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        197281,
    ),
    (
        "kiwipete",
        "r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1",
        4085603,
    ),
    (
        "endgame",
        "8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1",
        43238,
    ),
    (
        "promotion",
        "r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1",
        422333,
    ),
    (
        "tactical",
        "rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8",
        2103487,
    ),
    (
        "middlegame",
        "r4rk1/1pp1qppp/p1np1n2/2b1p1B1/2B1P1b1/P1NP1N2/1PP1QPPP/R4RK1 w - - 0 10",
        3894594,
    ),
];

#[repr(align(64))]
struct Storage([Board; 4097]);

#[inline(never)]
fn clone_batch(src: &[Board], dst: &mut [Board]) {
    for (s, d) in bb(src).iter().zip(dst.iter_mut()) {
        *d = s.clone();
    }
    bb(&*dst);
}

fn digest(values: &[Board]) -> u64 {
    values.iter().fold(14695981039346656037u64, |mut h, b| {
        for x in b.to_board96().unwrap() {
            h = (h ^ x as u64).wrapping_mul(1099511628211);
        }
        h
    })
}

fn main() {
    assert_eq!(std::mem::size_of::<Board>(), 96);
    assert_eq!(std::mem::align_of::<Board>(), 32);
    let boards: Vec<_> = POS
        .iter()
        .map(|(_, fen, _)| parse_fen_with_variant(fen, Variant::Standard).unwrap())
        .collect();
    let mut source = Box::new(Storage([boards[0]; 4097]));
    let mut target = Box::new(Storage([boards[0]; 4097]));
    println!(
        "case\tmedian_ns\tmin_ns\tmax_ns\tsrc_mod64\tdst_mod64\tsrc_mod4096\tdst_mod4096\tdigest"
    );
    for (label, n) in [("hot32", 32usize), ("mixed4096", 4096usize)] {
        for i in 0..=1 {
            for j in 0..=1 {
                let src = &mut source.0[i..i + n];
                let dst = &mut target.0[j..j + n];
                for (k, s) in src.iter_mut().enumerate() {
                    *s = boards[k % boards.len()];
                }
                for d in dst.iter_mut() {
                    *d = boards[5];
                }
                assert_eq!(src.as_ptr() as usize % 64, i * 32);
                assert_eq!(dst.as_ptr() as usize % 64, j * 32);
                assert_ne!(src.as_ptr(), dst.as_ptr());
                let source_hash = digest(src);
                clone_batch(src, dst);
                assert_eq!(digest(dst), source_hash);
                dst[0] = boards[5]; // Mutating the destination may not affect source.
                assert_eq!(digest(src), source_hash);
                clone_batch(src, dst);
                let t = Instant::now();
                let mut loops = 0u64;
                while t.elapsed().as_millis() < 5 {
                    clone_batch(src, dst);
                    loops += 1;
                }
                let iters = ((loops as f64 * 30.0 / t.elapsed().as_secs_f64() / 1000.0) as u64)
                    .clamp(1, 10_000_000);
                let mut samples = [0.0; 5];
                for s in &mut samples {
                    let t = Instant::now();
                    for _ in 0..iters {
                        clone_batch(src, dst);
                    }
                    *s = t.elapsed().as_secs_f64() * 1e9 / iters as f64;
                }
                samples.sort_by(f64::total_cmp);
                for (a, b) in src.iter().zip(dst.iter()) {
                    assert_eq!(a.to_board96().unwrap(), b.to_board96().unwrap());
                    assert_eq!(a.zobrist(), b.zobrist());
                }
                assert_eq!(source_hash, digest(dst));
                println!(
                    "{label}-{i}{j}\t{:.3}\t{:.3}\t{:.3}\t{}\t{}\t{}\t{}\t{:016x}",
                    samples[2],
                    samples[0],
                    samples[4],
                    src.as_ptr() as usize % 64,
                    dst.as_ptr() as usize % 64,
                    src.as_ptr() as usize % 4096,
                    dst.as_ptr() as usize % 4096,
                    source_hash
                );
            }
        }
    }
}
