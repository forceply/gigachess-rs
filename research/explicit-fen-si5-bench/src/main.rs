// SPDX-License-Identifier: MIT
use chessdb::{GameId,read::{Database as _,RecordRead,SearchCount},query::{Query,Expr},record::Cancel};
use scidvault::{Database,Options,Scratch};use std::{path::PathBuf,time::Instant,hint::black_box};use sha2::{Sha256,Digest};
fn main(){
 let path=PathBuf::from(std::env::args().nth(1).unwrap());let cancel=Cancel::default();let db=Database::open(&path,Options::default(),&cancel).unwrap();let mut scratch=Scratch::default();
 let mut digest=Sha256::new();let mut plies=0usize;db.read(&cancel,|s|{assert_eq!(s.query_count(&Query::new(Expr::True))?,112);for i in 0..112 {let r=s.read_record(GameId(i),&mut scratch)?.record;let b=r.game.start.board()?;assert!(b.is_chess960());digest.update(b.to_board96().unwrap());r.attributes.validate_playable(&r.game)?;for m in &r.game.line.moves {digest.update(m.word.to_le_bytes());plies+=1;}}Ok(())}).unwrap();assert_eq!(plies,336);println!("identity:{:x}:112:{plies}",digest.finalize());
 for _ in 0..11 {let now=Instant::now();db.read(&cancel,|s|{for _ in 0..128{for i in 0..112 {let r=s.read_record(GameId(i),&mut scratch)?.record;black_box(r.game.start.board()?);black_box(r);}}Ok(())}).unwrap();println!("ns:{}",now.elapsed().as_nanos());}
}
