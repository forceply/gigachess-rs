// SPDX-License-Identifier: MIT
// Independent synthetic SI3/SI4, format envelope from our own ScidVault's
// published codec/index and source fixtures. No external chess database data.
use chessdb::{GameId,read::{Database as _,RecordRead},record::{Cancel,Error}};
use gigachess::{fen::parse_fen_with_variant,Variant};
use scidvault::{Database,Family,Options,Scratch};
use std::{fs,path::{Path,PathBuf}};
fn fixture(dir:&Path, family:u8, fen:&str)->PathBuf {
    fs::create_dir(dir).unwrap();
    let (version,header,width)=if family==3 {(300u16,128,46)}else{(400u16,182,47)};
    let p=dir.join(format!("database.si{family}"));
    let mut body=vec![0,1];body.extend_from_slice(fen.as_bytes());body.extend_from_slice(&[0,15]);
    let mut index=vec![0;header+width];index[..8].copy_from_slice(b"Scid.si\0");index[8..10].copy_from_slice(&version.to_be_bytes());index[16]=1;
    index[header+4..header+6].copy_from_slice(&(body.len() as u16).to_be_bytes());
    // Four real namebase slots for IDs zero (missing "?" sentinel), not invalid IDs.
    let mut names=vec![0u8;36];names[..8].copy_from_slice(b"Scid.sn\0");
    for kind in 0..4 {names[14+3*kind]=1;names[26+3*kind]=1;names.extend_from_slice(&[0,0,1,1,b'?']);}
    fs::write(&p,index).unwrap();fs::write(p.with_extension(format!("sn{family}")),names).unwrap();fs::write(p.with_extension(format!("sg{family}")),body).unwrap();p
}
fn check(path:&Path,family:u8,fen:&str,accept:bool){
    let cancel=Cancel::default();let db=Database::open(path,Options::default(),&cancel).expect("synthetic legacy envelope opens");assert_eq!(db.family(),if family==3 {Family::Si3}else{Family::Si4});
    let mut scratch=Scratch::default();
    match db.read(&cancel,|session|{let record=session.read_record(GameId(0),&mut scratch)?;assert!(record.record.game.line.moves.is_empty());Ok(record.record.game.start.board()?.to_board96().unwrap())}) {
        Ok(bytes)=>{assert!(accept,"unexpected acceptance {family}: {fen}");assert_eq!(bytes,parse_fen_with_variant(fen,Variant::Standard).unwrap().to_board96().unwrap());println!("SI{family} accepted exact standard Board96: {fen}");}
        Err(e)=>{assert!(!accept,"unexpected rejection {family}: {fen}: {e:?}");assert!(matches!(e,Error::Unsupported("SCID variant")),"wrong error {e:?}");println!("SI{family} rejected exact unsupported variant: {fen}");}
    }
}
fn main(){
    let mode=std::env::args().nth(1).expect("published or candidate");let candidate=match mode.as_str(){"published"=>false,"candidate"=>true,_=>panic!("mode")};
    let root=PathBuf::from(std::env::args().nth(2).expect("scratch path"));fs::create_dir(&root).unwrap();
    for family in [3,4] {
        for (name,fen,accept) in [
            ("real","rnbqkb1r/ppppp1pp/3n1p2/8/1QP5/5P2/PP1PP1PP/RNBK1BNR b kq - 6 5",candidate),
            ("white-inactive","r3k2r/8/8/8/8/8/8/3K4 b kq - 0 1",candidate),
            ("black-inactive","3k4/8/8/8/8/8/8/R3K2R w KQ - 0 1",candidate),
            ("control","4k3/8/8/8/8/8/8/4K3 w - - 0 1",true),
            ("true960","r2k3r/8/8/8/8/8/8/4K3 b ha - 0 1",false),
        ] {let p=fixture(&root.join(format!("si{family}-{name}")),family,fen);check(&p,family,fen,accept);}
    }
}
