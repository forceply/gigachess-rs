// SPDX-License-Identifier: MIT
use gigachess::{Board, Variant, fen::{parse_fen,parse_fen_with_variant,FenError}};
fn compare(fen:&str){
    for variant in [Variant::Standard,Variant::Chess960] {
        let slow=parse_fen(fen).and_then(|b| b.with_variant(variant).map_err(|e|FenError(e.to_string())));
        let fast=parse_fen_with_variant(fen,variant);
        match (slow,fast) {
            (Ok(a),Ok(b))=>{assert_eq!(a.to_board96().unwrap(),b.to_board96().unwrap(),"{fen}");assert_eq!(b.zobrist(),b.zobrist_full());assert_eq!(a.checkers_bb(),b.checkers_bb());assert_eq!(a.repetition_key(),b.repetition_key());assert_eq!(a.variant(),b.variant());assert_eq!(a.to_fen(),b.to_fen());assert_eq!(Board::from_board96(&b.to_board96().unwrap()).unwrap().to_board96().unwrap(),b.to_board96().unwrap());}
            (Err(a),Err(b))=>assert_eq!(a,b,"{fen}"),
            (a,b)=>panic!("admission mismatch {fen}: {a:?} != {b:?}"),
        }
    }
}
fn rng(seed:&mut u64)->usize{*seed=seed.wrapping_mul(6364136223846793005).wrapping_add(1442695040888963407);(*seed>>32) as usize}
#[test]fn all_960_and_randomized_legal_prefixes(){
    let mut seed=0x9c4d43b7u64;let mut count=0;
    for fen in include_str!("data/independent-chess960-starts.fen").lines().filter(|s|!s.trim().is_empty()) {
        compare(fen);let mut board=parse_fen_with_variant(fen,Variant::Chess960).unwrap();count+=1;
        for _ in 0..32 {let moves=board.legal_moves();if moves.is_empty(){break;}let m=moves[rng(&mut seed)%moves.len()];board.play(m).unwrap();compare(&board.to_fen());}
    }
    assert_eq!(count,960);
    for _ in 0..64 {let mut b=Board::startpos();for _ in 0..128 {compare(&b.to_fen());let moves=b.legal_moves();if moves.is_empty(){break;}let m=moves[rng(&mut seed)%moves.len()];b.play(m).unwrap();}}
}
#[test]fn malformed_and_corner_exact_error_precedence(){
    let seeds=["rnbqkb1r/ppppp1pp/3n1p2/8/1QP5/5P2/PP1PP1PP/RNBK1BNR b kq - 6 5","r2k3r/8/8/8/8/8/8/4K3 b ha - 0 1","4k3/8/8/8/8/8/8/1R2K1R1 w GB - 0 1","4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1","1r2k3/P7/8/8/8/8/8/4K3 w - - 0 1","4k3/8/8/8/8/8/8/4K3 w - - 0 1","3k4/8/8/8/8/8/8/R3K2R w KQ - 0 1","rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"];
    let alphabet=b"pnbrqkPNBRQK1234567890/ wbkqKQabcdefghABCDEFGH-+\t\nz@?";let mut rand=0x7ba4952f3u64;
    for seed in seeds {compare(seed);for _ in 0..12_000 {let mut data=seed.as_bytes().to_vec();let edits=1+rng(&mut rand)%4;for _ in 0..edits {let i=rng(&mut rand)%data.len();match rng(&mut rand)%3 {0=>data[i]=alphabet[rng(&mut rand)%alphabet.len()],1=>data.insert(i,alphabet[rng(&mut rand)%alphabet.len()]),_=>{if data.len()>1 {data.remove(i);}}}}compare(std::str::from_utf8(&data).unwrap());}}
    for fen in ["", "💠 w - -", "4k3/8/8/8/8/8/8/4K3 w - - +0 +1", "4k3/8/8/8/8/8/8/4K3 w - - 65535 65535", "4k3/8/8/8/8/8/8/4K3 w - - 65536 1", "4k3/8/8/8/8/8/8/R3K2R w KQK - 0 1", "4k3/8/8/8/8/8/8/R3K2R w AH - 0 1"] {compare(fen);}
}
