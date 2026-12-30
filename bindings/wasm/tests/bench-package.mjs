// SPDX-License-Identifier: MIT
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {join} from "node:path";
import {performance} from "node:perf_hooks";
import {Board as Wasm, initialize, replayBatch, nativeVersion} from "gigachess-wasm";
import {Board as JS, ensureZobristLoaded, ensureMagicTablesLoaded} from "gigachess";
import {Chess as Ultra, init} from "ultrachess";
const fixtures=process.env.GIGACHESS_FIXTURES;
assert.ok(fixtures);
await initialize();await ensureZobristLoaded();await ensureMagicTablesLoaded();await init();
const lines=name=>readFileSync(join(fixtures,name),"utf8").split("\n").filter(l=>l&&!l.startsWith("#"));
const median=v=>[...v].sort((a,b)=>a-b)[Math.floor(v.length/2)];
function paired(name, implementations, iterations=7) {
  const entries=Object.entries(implementations),times=Object.fromEntries(entries.map(([n])=>[n,[]]));
  let reference;
  for(let i=0;i<iterations+2;i++){
    for(let j=0;j<entries.length;j++){
      const [id,fn]=entries[(i+j)%entries.length];
      const begin=performance.now(),result=fn(),elapsed=performance.now()-begin;
      if(reference===undefined)reference=result;else assert.equal(result,reference,name+" output");
      if(i>=2)times[id].push(elapsed);
    }
  }
  console.log(JSON.stringify({name,iterations,result:reference,timesMs:times,medianMs:Object.fromEntries(Object.entries(times).map(([k,v])=>[k,median(v)]))}));
}
let epNotes=0;
const games=[];
for(const line of lines("lichess-2013-01-first300.uci")){
 const j=JS.fromFen(),u=Ultra.createSync();
 using w=new Wasm();
 const words=[],sans=[];
 try{
 for(const uci of line.trim().split(/\s+/)){const word=j.parseUci(uci);const san=j.toSan(word);assert.ok(j.play(word));assert.ok(w.play(word));u.move(san);words.push(word);sans.push(san);}
 const normalize=fen=>{const parts=fen.split(" ");if(!j.hasLegalEp())parts[3]="-";return parts.join(" ");};
 const expected=normalize(j.toFen());
 assert.equal(normalize(w.toFen()),expected);
 assert.equal(normalize(u.fen()),expected);
 if(j.toFen()!==u.fen())epNotes++;
 games.push({words:Uint16Array.from(words),sans,normalize,expected,bytes:j.toBinary()});
 }finally{u.dispose();}
}
console.log(JSON.stringify({nativeVersion,games:games.length,plies:games.reduce((n,g)=>n+g.words.length,0),epNotes}));
const jBoards=[],wBoards=[],uBoards=[];
for(const line of lines("samplefen1000.epd").slice(0,256)){
 const fen=line.trim().split(/\s+/).slice(0,4).join(" ")+" 0 1";
 const j=JS.fromFen(fen),w=Wasm.fromFen(fen),u=Ultra.createSync(fen);
 assert.equal(j.countLegalMoves(),w.countLegalMoves());
 assert.equal(u.moves({raw:true}).length,w.countLegalMoves());
 jBoards.push(j);wBoards.push(w);uBoards.push(u);
}
const loops=1000,buffer=new Uint16Array(256),ultraBuffer=new Uint32Array(256);
paired("count_only_256x1000",{
 js:()=>{let n=0;for(let r=0;r<loops;r++)for(const b of jBoards)n+=b.countLegalMoves();return n;},
 wasm:()=>{let n=0;for(let r=0;r<loops;r++)for(const b of wBoards)n+=b.countLegalMoves();return n;}
});
paired("caller_owned_list_256x1000",{
 js:()=>{let n=0;for(let r=0;r<loops;r++)for(const b of jBoards)n+=b.legalMovesInto(buffer);return n;},
 wasm:()=>{let n=0;for(let r=0;r<loops;r++)for(const b of wBoards)n+=b.legalMovesInto(buffer);return n;},
 ultra_owned_copy:()=>{let n=0;for(let r=0;r<loops;r++)for(const b of uBoards){const a=b.moves({raw:true});ultraBuffer.set(a);n+=a.length;}return n;}
});
paired("allocated_or_immediate_list_256x1000_different_ownership",{
 js_owned:()=>{let n=0;for(let r=0;r<loops;r++)for(const b of jBoards)n+=b.legalMoves().length;return n;},
 wasm_owned:()=>{let n=0;for(let r=0;r<loops;r++)for(const b of wBoards)n+=b.legalMoves().length;return n;},
 ultra_immediate_view:()=>{let n=0;for(let r=0;r<loops;r++)for(const b of uBoards)n+=b.moves({raw:true}).length;return n;}
});
for(const [id,fen] of [["start","rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"],["kiwipete","r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1"]]){
 const j=JS.fromFen(fen),u=Ultra.createSync(fen);using w=Wasm.fromFen(fen);
 try{
 paired("perft_d4_x10_"+id,{
 js:()=>{let n=0;for(let r=0;r<10;r++)n+=j.perft(4);return n;},
 wasm:()=>{let n=0;for(let r=0;r<10;r++)n+=Number(w.perft(4));return n;},
 ultra:()=>{let n=0;for(let r=0;r<10;r++)n+=Number(u.perft(4));return n;}
 });
 }finally{u.dispose();}
}
paired("checked_san_real_300x10_normalized_fen",{
 js:()=>{let n=0;for(let r=0;r<10;r++)for(const g of games){const b=JS.fromFen();for(const san of g.sans)assert.ok(b.play(b.parseSan(san)));n+=g.normalize(b.toFen()).length;}return n;},
 wasm:()=>{let n=0;for(let r=0;r<10;r++)for(const g of games){using b=new Wasm();for(const san of g.sans)b.playSan(san);n+=g.normalize(b.toFen()).length;}return n;},
 ultra:()=>{let n=0;for(let r=0;r<10;r++)for(const g of games){const b=Ultra.createSync();try{for(const san of g.sans)b.move(san);n+=g.normalize(b.fen()).length;}finally{b.dispose();}}return n;}
});
const packed=Uint16Array.from(games.flatMap(g=>Array.from(g.words)));
const offsets=new Uint32Array(games.length+1);
for(let i=0;i<games.length;i++)offsets[i+1]=offsets[i]+games[i].words.length;
const expected=Buffer.concat(games.map(g=>Buffer.from(g.bytes)));
assert.deepEqual(Buffer.from(replayBatch(packed,offsets)),expected);
const selected=(x,off=0)=>x[off+8]+x[off+48]+x[off+80];
paired("checked_move2_real_300x10_board96",{
 js:()=>{let n=0;for(let r=0;r<10;r++)for(const g of games)n+=selected(JS.fromMoves2Checked(g.words).toBinary());return n;},
 wasm_per_game:()=>{let n=0;for(let r=0;r<10;r++)for(const g of games){using b=new Wasm();b.replay(g.words);n+=selected(b.toBinary());}return n;},
 wasm_batch:()=>{let n=0;for(let r=0;r<10;r++){const out=replayBatch(packed,offsets);for(let i=0;i<offsets.length-1;i++)n+=selected(out,i*96);}return n;}
});
console.log(JSON.stringify({batchIngressBytes:packed.byteLength+offsets.byteLength,batchEgressBytes:expected.length}));
for(const b of wBoards)b.free();for(const b of uBoards)b.dispose();
