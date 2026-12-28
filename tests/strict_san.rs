// SPDX-License-Identifier: MIT
use gigachess::{
    fen::{parse_fen, parse_fen_with_variant},
    san::{self, SanError, SuffixPolicy},
    Board, Move, Variant,
};

fn check_move(board: &Board, mv: Move) {
    let token = san::move_to_san(board, mv).unwrap();
    let before = board.to_board96().unwrap();
    let mut expected = *board;
    expected.play(mv).unwrap();
    let after = expected.to_board96().unwrap();
    let direct = san::resolve_san_strict(board, &token, SuffixPolicy::RequireExact).unwrap();
    assert_eq!(direct.mv, mv, "{} {}", board.to_fen(), token);
    assert_eq!(direct.parsed_suffix, direct.actual_suffix);
    assert_eq!(direct.actual_suffix, san::check_mate_suffix(&expected));
    let mut full = *board;
    let fused = san::resolve_san_strict_and_play_bytes(
        &mut full,
        token.as_bytes(),
        SuffixPolicy::RequireExact,
    )
    .unwrap();
    assert_eq!(direct, fused);
    assert_eq!(full.to_board96().unwrap(), after);
    let mut fast = *board;
    assert_eq!(
        san::resolve_san_strict_and_play_fast_bytes(
            &mut fast,
            token.as_bytes(),
            SuffixPolicy::RequireExact
        )
        .unwrap(),
        direct
    );
    fast.refresh_caches().unwrap();
    assert_eq!(fast.to_board96().unwrap(), after);
    let invalid = format!(
        "{}{}",
        token.trim_end_matches(['+', '#']),
        if direct.actual_suffix == Some('#') {
            "+"
        } else {
            "#"
        }
    );
    let mut bad = *board;
    assert!(
        matches!(
            san::resolve_san_strict_and_play(&mut bad, &invalid, SuffixPolicy::RequireExact),
            Err(SanError::InvalidSuffix { .. })
        ),
        "{} {}",
        board.to_fen(),
        invalid
    );
    assert_eq!(bad.to_board96().unwrap(), before);
    assert!(matches!(
        san::resolve_san_strict_and_play_fast_bytes(
            &mut bad,
            invalid.as_bytes(),
            SuffixPolicy::RequireExact
        ),
        Err(SanError::InvalidSuffix { .. })
    ));
    assert_eq!(bad.to_board96().unwrap(), before);
    assert_eq!(board.to_board96().unwrap(), before);
}

#[test]
fn all_960_and_random_legal_san_full_and_fast_parity() {
    let mut seed = 0xC994_2823_1AFD_DDE3_u64;
    let mut count = 0usize;
    let roots = include_str!("data/independent-chess960-starts.fen");
    assert_eq!(roots.lines().count(), 960);
    for fen in roots.lines() {
        let mut board = parse_fen_with_variant(fen, Variant::Chess960).unwrap();
        for _ in 0..5 {
            let moves = board.legal_moves();
            for &mv in &moves {
                check_move(&board, mv);
                count += 1;
            }
            if moves.is_empty() {
                break;
            }
            seed ^= seed << 13;
            seed ^= seed >> 7;
            seed ^= seed << 17;
            board.play(moves[seed as usize % moves.len()]).unwrap();
        }
    }
    for _ in 0..100 {
        let mut board = Board::startpos();
        for _ in 0..100 {
            let moves = board.legal_moves();
            if moves.is_empty() {
                break;
            }
            seed ^= seed << 13;
            seed ^= seed >> 7;
            seed ^= seed << 17;
            let mv = moves[seed as usize % moves.len()];
            check_move(&board, mv);
            count += 1;
            board.play(mv).unwrap();
        }
    }
    assert!(count > 100_000, "{count} legal SAN cases");
    eprintln!("{count} exact strict SAN, full/fast Board96 and invalid-suffix rollback cases");
}

#[test]
fn strict_grammar_capture_and_malformed_input_never_mutate() {
    let mut board = Board::startpos();
    let start = board.to_board96().unwrap();
    for tok in [
        "", "e", "Pe4", "e4!", "e4++", "e4+#", "O-O-O-O", "0-0", "OO", "e8Q", "--", "Z0", " Nf3",
        "Nf3 ", "e2e4", "Ne2f", "nF3",
    ] {
        assert_eq!(
            san::resolve_san_strict_and_play(&mut board, tok, SuffixPolicy::RequireExact),
            Err(SanError::Malformed),
            "{tok}"
        );
        assert_eq!(board.to_board96().unwrap(), start);
    }
    for tok in ["exd3", "Nxf3", "e8=Q", "Qh5", "O-O", "e3=Q"] {
        assert_eq!(
            san::resolve_san_strict_and_play(&mut board, tok, SuffixPolicy::RequireExact),
            Err(SanError::Illegal),
            "{tok}"
        );
        assert_eq!(board.to_board96().unwrap(), start);
    }
    for a in 0u8..=255 {
        for b in 0u8..=255 {
            let mut copy = board;
            let bytes = [a, b];
            let result = san::resolve_san_strict_and_play_bytes(
                &mut copy,
                &bytes,
                SuffixPolicy::RequireExact,
            );
            if result.is_err() {
                assert_eq!(copy.to_board96().unwrap(), start);
            }
        }
    }
    assert_eq!(
        san::resolve_san_strict(&board, "e4+", SuffixPolicy::ValidatePresent),
        Err(SanError::InvalidSuffix {
            found: Some('+'),
            expected: None
        })
    );
    assert!(san::resolve_san_strict(&board, "e4+", SuffixPolicy::Ignore).is_ok());
}

#[test]
fn promotion_castling_en_passant_and_mate_suffix() {
    for fen in [
        "r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1",
        "r2k3r/8/8/8/8/8/8/R2K3R w HAha - 0 1",
        "4k3/P7/8/8/8/8/7p/4K3 w - - 0 1",
        "4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1",
        "7k/5Q2/6K1/8/8/8/8/8 w - - 0 1",
        "4k3/8/8/8/8/2N1N3/8/4K3 w - - 0 1",
    ] {
        let board = parse_fen(fen).unwrap();
        for mv in board.legal_moves() {
            check_move(&board, mv);
        }
    }
    let board = parse_fen("4k3/8/8/8/8/2N1N3/8/4K3 w - - 0 1").unwrap();
    assert_eq!(
        san::resolve_san_strict(&board, "Nd5", SuffixPolicy::Ignore),
        Err(SanError::Ambiguous)
    );
}
