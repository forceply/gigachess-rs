// SPDX-License-Identifier: MIT
use gigachess::{
    fen::{parse_fen, parse_fen_with_variant},
    Board, Variant,
};

#[test]
fn inactive_king_does_not_imply_chess960() {
    for fen in [
        "rnbqkb1r/ppppp1pp/3n1p2/8/1QP5/5P2/PP1PP1PP/RNBK1BNR b kq - 6 5",
        "r3k2r/8/8/8/8/8/8/3K4 b kq - 0 1",
        "3k4/8/8/8/8/8/8/R3K2R w KQ - 0 1",
        "3k4/8/8/8/8/8/8/3K4 w - - 6 5",
    ] {
        let inferred = parse_fen(fen).unwrap();
        let standard = parse_fen_with_variant(fen, Variant::Standard).unwrap();
        let explicit960 = parse_fen_with_variant(fen, Variant::Chess960).unwrap();
        assert_eq!(inferred.variant(), Variant::Standard, "{fen}");
        assert_eq!(
            inferred.to_board96().unwrap(),
            standard.to_board96().unwrap(),
            "{fen}"
        );
        assert_eq!(explicit960.variant(), Variant::Chess960);
        let a = standard.to_board96().unwrap();
        let b = explicit960.to_board96().unwrap();
        assert_eq!(
            a.iter()
                .zip(b.iter())
                .enumerate()
                .filter_map(|(i, (a, b))| (a != b).then_some(i))
                .collect::<Vec<_>>(),
            vec![78]
        );
        assert_eq!(standard.zobrist(), explicit960.zobrist());
        assert_eq!(standard.repetition_key(), explicit960.repetition_key());
        assert_eq!(
            Board::from_board96(&b).unwrap().variant(),
            Variant::Chess960
        );
    }
}

#[test]
fn actual_active_nonstandard_geometry_remains_chess960() {
    for fen in [
        "r2k3r/8/8/8/8/8/8/4K3 b ha - 0 1",
        "4k3/8/8/8/8/8/8/1R2K1R1 w GB - 0 1",
    ] {
        let inferred = parse_fen(fen).unwrap();
        assert_eq!(inferred.variant(), Variant::Chess960, "{fen}");
        assert_eq!(
            inferred.to_board96().unwrap(),
            parse_fen_with_variant(fen, Variant::Chess960)
                .unwrap()
                .to_board96()
                .unwrap()
        );
        assert!(parse_fen_with_variant(fen, Variant::Standard).is_err());
    }
}
