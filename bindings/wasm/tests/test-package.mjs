// SPDX-License-Identifier: MIT
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {join} from "node:path";
import {createRequire} from "node:module";
import {Board, initialize, initializeSync, initialized, replayBatch, nativeVersion} from "gigachess-wasm";
import {Board as JsBoard, ensureZobristLoaded, ensureMagicTablesLoaded} from "gigachess";
const fixtureDir = process.env.GIGACHESS_FIXTURES;
assert.ok(fixtureDir);
const lines = file => readFileSync(join(fixtureDir,file),"utf8").split("\n").filter(x=>x&&!x.startsWith("#"));
const hex = value => Buffer.from(value).toString("hex");
const key = value => value.toString(16).padStart(16,"0");
const sorted = values => Array.from(values).sort((a,b)=>a-b);
assert.equal(nativeVersion, "0.6.1");
assert.equal(initialized(),false);
assert.throws(()=>new Board(), /not initialized/);
await Promise.all([initialize(),initialize()]);
assert.equal(initialized(),true);
initializeSync();
const require = createRequire(import.meta.url);
assert.equal(require("gigachess-wasm").Board, Board);
await ensureZobristLoaded();
await ensureMagicTablesLoaded();
let hashCases=0, variantCases=0, boardCases=0, moveCases=0, chess960Cases=0, castles=0, realGames=0, realPlies=0;
for (const l of lines("position-keys-v1.tsv")) {
  const [id,v,fen,poly,fide]=l.split("\t");
  using b=Board.fromFen(fen,v==="960"?"chess960":"standard");
  assert.equal(key(b.zobristBigInt()),poly,id);
  assert.equal(key(b.repetitionKeyBigInt()),fide,id);
  hashCases++;
}
for (const l of lines("explicit-variant-v1.tsv")) {
  const [fen,v,accept]=l.split("\t");
  if(accept==="1"){using b=Board.fromFen(fen,v);assert.equal(b.isChess960,v==="chess960");}
  else assert.throws(()=>Board.fromFen(fen,v));
  variantCases++;
}
for (const l of lines("board96-v1.tsv")) {
  const [id,fen,move,before,after]=l.split("\t");
  using b=Board.fromBinary(Uint8Array.from(Buffer.from(before,"hex")));
  assert.equal(hex(b.toBinary()),before,id);
  assert.equal(b.toFen(),fen,id);
  assert.equal(b.play(parseInt(move,16)),true,id);
  assert.equal(hex(b.toBinary()),after,id);
  boardCases++;
}
for (const l of lines("moves2-v1.tsv")) {
 const [id,from,to,promo,expected]=l.split("\t");
 assert.equal((Number(from)|(Number(to)<<6)|(Number(promo)<<12)).toString(16).padStart(4,"0"),expected,id);
 moveCases++;
}
function compressRank(rank){
 let out="",spaces=0;
 for(const piece of rank){if(piece===" "){spaces++;continue;}if(spaces){out+=spaces;spaces=0;}out+=piece;}
 return out+(spaces||"");
}
const buf=new Uint16Array(256);
for (const fen of lines("independent-chess960-starts.fen")) {
  using b=Board.fromFen(fen,"chess960"); const j=JsBoard.fromFenWithVariant(fen,"chess960");
  assert.equal(hex(b.toBinary()),hex(j.toBinary()));
  assert.deepEqual(sorted(b.legalMoves()),sorted(j.legalMoves()));
  chess960Cases++;
  // Preserve each initial king/rook arrangement with a clear board and a
  // black king off both white rook files. Verify every legal castling transition.
  const row=fen.split(" ")[0].split("/")[7];
  const king=row.indexOf("K"),rooks=[...row].flatMap((piece,i)=>piece==="R"?[i]:[]);
  const black=[...Array(8).keys()].find(i=>!rooks.includes(i));
  const whiteRank=new Array(8).fill(" ");whiteRank[king]="K";for(const r of rooks)whiteRank[r]="R";
  const blackRank=new Array(8).fill(" ");blackRank[black]="k";
  const rights=rooks.slice().reverse().map(r=>String.fromCharCode(65+r)).join("");
  const clear=compressRank(blackRank)+"/8/8/8/8/8/8/"+compressRank(whiteRank)+" w "+rights+" - 0 1";
  using w=Board.fromFen(clear,"chess960"); const a=JsBoard.fromFenWithVariant(clear,"chess960");
  assert.deepEqual(sorted(w.legalMoves()),sorted(a.legalMoves()),clear);
  for(const m of w.legalMoves()) {
    if((m&63)!==king||!rooks.includes((m>>6)&63))continue;
    using copy=w.clone();const expected=a.clone();assert.ok(copy.play(m));assert.ok(expected.play(m));
    assert.equal(hex(copy.toBinary()),hex(expected.toBinary()),clear);castles++;
  }
}
const corpus=lines("lichess-2013-01-first300.uci"), allWords=[], offsets=[0], endpoints=[];
for (const line of corpus) {
 using b=new Board(); const j=JsBoard.fromFen();
 for (const uci of line.trim().split(/\s+/)) {
    const word=j.parseUci(uci); assert.notEqual(word,null);
    const san=j.toSan(word);assert.equal(b.parseSan(san),word);
    assert.equal(b.toSan(word),san);
    assert.ok(b.play(word)); assert.ok(j.play(word));
    assert.equal(hex(b.toBinary()),hex(j.toBinary()));
    assert.equal(b.zobristBigInt(),j.zobristBigInt());
    assert.equal(key(b.repetitionKeyBigInt()),j.repetitionKeyHex());
    assert.deepEqual(sorted(b.legalMoves()),sorted(j.legalMoves()));
    const n=b.legalMovesInto(buf);assert.deepEqual(sorted(buf.subarray(0,n)),sorted(j.legalMoves()));
    allWords.push(word);realPlies++;
 }
 assert.equal(b.toFen(),j.toFen());
 offsets.push(allWords.length);endpoints.push(Buffer.from(b.toBinary()));realGames++;
}
const batch=replayBatch(Uint16Array.from(allWords),Uint32Array.from(offsets));
assert.deepEqual(Buffer.from(batch),Buffer.concat(endpoints));
using start=new Board();
assert.equal(start.perft(4),197281n);
assert.equal(start.parseUci("e2e4"),1804);
assert.equal(start.toSan(1804),"e4");
const original=hex(start.toBinary());
for(const invalid of [-1,65536,1.5,NaN,Infinity])assert.throws(()=>start.play(invalid),TypeError);
for(const illegal of [0,0xf123,1])assert.equal(start.play(illegal),false);
assert.equal(hex(start.toBinary()),original);
assert.throws(()=>start.replay(Uint16Array.of(1804,0)));assert.equal(hex(start.toBinary()),original);
assert.throws(()=>Board.fromFen(null));
assert.throws(()=>start.loadFen("not fen")); assert.equal(hex(start.toBinary()),original);
assert.throws(()=>start.loadBinary(new Uint8Array(96)));assert.equal(hex(start.toBinary()),original);
assert.throws(()=>Board.fromBinary(new Uint8Array(95)),TypeError);
assert.throws(()=>start.loadFen("4k3/8/8/8/8/8/8/4K3 w - - 0 1","unknown"),TypeError);
assert.throws(()=>replayBatch(Uint16Array.of(1804),Uint32Array.of(1,1)));
assert.throws(()=>replayBatch(Uint16Array.of(1804),Uint32Array.of(0,2,1)));
assert.throws(()=>replayBatch(Uint16Array.of(1804,0),Uint32Array.of(0,1,2)));
assert.equal(replayBatch(new Uint16Array(0),Uint32Array.of(0)).length,0);
assert.equal(hex(replayBatch(new Uint16Array(0),Uint32Array.of(0,0),start.toBinary())),original);
assert.throws(()=>start.legalMovesInto(new Uint16Array(255)));
assert.throws(()=>start.legalMovesInto(new Uint16Array(new SharedArrayBuffer(512))));
assert.ok(start.isLegal(65535));assert.equal(start.parseSan("--"),65535);
assert.equal(start.parseUci("0000"),65535);assert.equal(start.toSan(65535),"--");
assert.ok(!Array.from(start.legalMoves()).includes(65535)); using pass=start.clone(); assert.ok(pass.play(65535));
using check=Board.fromFen("4k3/8/8/8/8/8/4r3/4K3 w - - 0 1");
assert.ok(check.inCheck());assert.equal(check.play(65535),false);assert.equal(check.parseSan("--"),null);
const owned = new Uint16Array(256);
owned.set = () => {throw new Error("overridden method must not receive raw native view")};
start.legalMovesInto(owned);const saved=owned.slice();
const many=Array.from({length:2048},()=>new Board());
for(const b of many)b.free();
assert.deepEqual(owned.slice(),saved);start.legalMovesInto(owned);assert.deepEqual(owned.slice(),saved);
const dead=new Board();dead.free();dead.free();assert.throws(()=>dead.legalMoves());
console.log(JSON.stringify({nativeVersion,hashCases,variantCases,boardCases,moveCases,chess960Cases,castles,realGames,realPlies,batchGames:endpoints.length,checkedInput:true,ownedOutputAfterGrowth:true}));
