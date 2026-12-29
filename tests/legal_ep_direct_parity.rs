// SPDX-License-Identifier: MIT
use gigachess::{Board,Color,Role,Square,Move,Variant,fen::{parse_fen,parse_fen_allow_illegal,parse_fen_with_variant}};
fn oracle(b:&Board){
    let target=b.en_passant();let mut geometry=false;let mut legal=false;
    if let Some(t)=target {let side=b.turn();let pawns=b.piece_bb(side,Role::Pawn);for from in 0u8..64 {if pawns&(1u64<<from)==0{continue;}let f=Square::try_new(from).unwrap();if f.file().abs_diff(t.file())==1 && (t.rank() as i32-f.rank() as i32)==if side==Color::White{1}else{-1} {geometry=true;legal|=b.is_legal(Move::quiet(f,t));}}}
    assert_eq!(b.legal_en_passant(),if legal{target}else{None},"{}",b.to_fen());
    let key=if geometry&&!legal {let text=b.to_fen();let mut fields:Vec<_>=text.split_whitespace().collect();fields[3]="-";parse_fen_allow_illegal(&fields.join(" ")).unwrap().zobrist()}else{b.zobrist()};
    assert_eq!(b.repetition_key(),key,"{}",b.to_fen());assert_eq!(b.zobrist(),b.zobrist_full());
}
fn rng(seed:&mut u64)->usize{*seed=seed.wrapping_mul(6364136223846793005).wrapping_add(1442695040888963407);(*seed>>32) as usize}
fn fen(cells:&[u8;64],side:Color,target:Square)->String{
 let mut p=String::new();for rank in (0..8).rev(){let mut n=0;for file in 0..8{let c=cells[rank*8+file];if c==0{n+=1;}else{if n>0{p.push(char::from(b'0'+n));n=0;}p.push(c as char);}}if n>0{p.push(char::from(b'0'+n));}if rank>0{p.push('/');}}
 let [file,rank]=target.to_alg();format!("{p} {} - {}{} 0 1",if side==Color::White{"w"}else{"b"},file as char,rank as char)
}
#[test]fn randomized_ep_geometry_and_full_key_parity(){
 let mut seed=0xc7082412u64;let mut accepted=0;
 for side in [Color::White,Color::Black]{for file in 0u8..8{let rank=if side==Color::White{5}else{2};let target=Square::from_coords(file,rank);let victim_rank=if side==Color::White{4}else{3};for _ in 0..5000{
  let mut cells=[0u8;64];cells[usize::from(victim_rank*8+file)]=if side==Color::White{b'p'}else{b'P'};
  for adjacent in [file.checked_sub(1),file.checked_add(1).filter(|x|*x<8)].into_iter().flatten(){if rng(&mut seed)%3!=0 {cells[usize::from(victim_rank*8+adjacent)]=if side==Color::White{b'P'}else{b'p'};}}
  for k in [b'K',b'k']{loop{let pos=rng(&mut seed)%64;if pos!=target.index()&&cells[pos]==0{cells[pos]=k;break;}}}
  let pieces=b"QBRNqbrnPp";for _ in 0..12 {let pos=rng(&mut seed)%64;let piece=pieces[rng(&mut seed)%pieces.len()];if pos!=target.index()&&cells[pos]==0&&(!(piece==b'P'||piece==b'p')||pos/8!=0&&pos/8!=7){cells[pos]=piece;}}
  let text=fen(&cells,side,target);if let Ok(b)=parse_fen_allow_illegal(&text){accepted+=1;oracle(&b);if let Ok(valid)=parse_fen(&text){let bytes=valid.to_board96().unwrap();assert_eq!(bytes,Board::from_board96(&bytes).unwrap().to_board96().unwrap());let explicit=parse_fen_with_variant(&text,Variant::Chess960).unwrap();oracle(&explicit);}}
 }}}
 assert!(accepted>50_000,"{accepted}");
}
#[test]fn exact_pins_and_double_check_witnesses(){for f in ["k3r3/8/8/3pP3/8/8/8/4K3 w - d6 0 1","4k3/8/8/r4pPK/8/8/8/8 w - f6 0 1","b3k3/8/8/3pP3/8/8/6K1/8 w - d6 0 1","4k3/8/8/2PpP3/8/8/8/4K3 w - d6 0 1","4k3/8/8/8/2pPp3/8/8/4K3 b - d3 0 1","4k3/8/8/8/3Pp3/8/8/4K3 b - d3 0 1","4k3/8/8/3pP3/8/3n1n2/8/4K3 w - d6 0 1"]{oracle(&parse_fen_allow_illegal(f).unwrap());}}
