// SPDX-License-Identifier: MIT
//! Full raw-word pseudo/legal parity witness for independent archive comparison.
use gigachess::{fen::parse_fen, Board, Move};
use std::io::{self, Write};

fn witness(b: &Board, out: &mut impl Write) {
    let mut bits = [0u8; 16384];
    for word in 0..=u16::MAX {
        let mv = Move::from_word(word);
        let i = word as usize;
        bits[i / 4] |=
            ((b.is_pseudo_legal(mv) as u8) | ((b.is_legal(mv) as u8) << 1)) << ((i % 4) * 2);
    }
    out.write_all(&bits).unwrap();
}
fn main() {
    let mut out = io::BufWriter::new(io::stdout().lock());
    for fen in [
        "4k3/P6p/8/8/8/8/p6P/4K3 w - - 0 1",
        "4k3/P6p/8/8/8/8/p6P/4K3 b - - 0 1",
        "4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1",
        "4k3/8/8/8/3Pp3/8/8/4K3 b - d3 0 1",
        "k3r3/8/8/3pP3/8/8/8/4K3 w - d6 0 1",
        "4k3/pppppppp/8/8/8/8/PPPPPPPP/4K3 w - - 0 1",
        "4k3/pppppppp/8/8/8/8/PPPPPPPP/4K3 b - - 0 1",
    ] {
        witness(&parse_fen(fen).unwrap(), &mut out);
    }
    let mut rng = 0x42cafe123456789fu64;
    let mut b = Board::startpos();
    for i in 0..256 {
        witness(&b, &mut out);
        let moves = b.legal_moves();
        if moves.is_empty() || i % 50 == 49 {
            b = Board::startpos();
            continue;
        }
        rng ^= rng << 13;
        rng ^= rng >> 7;
        rng ^= rng << 17;
        b.play(moves[rng as usize % moves.len()]).unwrap();
    }
}
