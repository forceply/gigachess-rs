// SPDX-License-Identifier: MIT
#![cfg(feature="replay-foundation")]
use gigachess::{Board,Move,Flow,fen::parse_fen,san::san_to_move,replay::foundation::ValidatedReplayStart};
fn check(start:Board, tokens:&[&str]) {
    let mut b=start;let mut words=Vec::new();let mut expected=vec![b.to_board96().unwrap()];
    for t in tokens {let m=if *t=="--" {Move::NULL}else{san_to_move(&b,t).unwrap()}; b.play(m).unwrap();words.push(m.word());expected.push(b.to_board96().unwrap());}
    let v=ValidatedReplayStart::new(&start).unwrap();let c=v.certify_words_independent(&words,true).unwrap();let plan=c.prepare_logical_roles();assert_eq!(plan.metadata_bytes(),words.len());
    for stop in 0..=words.len(){let mut n=0;let mut out=plan.replay_positions(|b,p|{assert_eq!(p,n);n+=1;let mut b=*b;b.refresh_caches().unwrap();assert_eq!(b.to_board96().unwrap(),expected[p]);if p==stop{Flow::Break}else{Flow::Continue}});assert_eq!(n,stop+1);out.refresh_caches().unwrap();assert_eq!(out.to_board96().unwrap(),expected[stop]);}
}
#[test]fn special_and_ordinary(){
    check(Board::startpos(), &["e4","d5","exd5","Qxd5","Nc3","Qd8","--"]);
    check(parse_fen("4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1").unwrap(), &["exd6"]);
    check(parse_fen("1r2k3/P7/8/8/8/8/8/4K3 w - - 0 1").unwrap(), &["axb8=Q+"]);
    check(parse_fen("r2k3r/8/8/8/8/8/8/R2K3R w HAha - 0 1").unwrap(), &["O-O"]);
    check(parse_fen("r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1").unwrap(), &["O-O-O"]);
}
