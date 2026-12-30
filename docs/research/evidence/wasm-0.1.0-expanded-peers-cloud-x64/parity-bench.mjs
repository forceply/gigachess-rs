import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {Board as W,initialize} from 'gigachess-wasm';
import {Board as J,ensureMagicTablesLoaded,ensureZobristLoaded} from 'gigachess';
import {Chess as U,init as initUltra} from 'ultrachess';
import {ChessDown as C} from '@d0paminedriven/chessdown-wasm';
const req=createRequire(import.meta.url),savedFetch=globalThis.fetch;
globalThis.fetch=undefined;const F=req('ffish');await new Promise((resolve,reject)=>{if(F.Board)resolve();else {F.onRuntimeInitialized=resolve;setTimeout(()=>reject(Error('ffish init timeout')),10000).unref()}});globalThis.fetch=savedFetch;
await initialize();await ensureZobristLoaded();await ensureMagicTablesLoaded();await initUltra();
const fixtures='../gigawasm-registry-rebenchmark.KUff3xXa/source/tests/data';
const lines=n=>readFileSync(fixtures+'/'+n,'utf8').split('\n').filter(l=>l&&!l.startsWith('#'));
const squares=Array.from({length:64},(_,i)=>'abcdefgh'[i%8]+(1+(i>>3)));
const uciWord=w=>squares[w&63]+squares[(w>>6)&63]+(' nbrq'[(w>>12)&7]??'').trim();
const canonical=u=>({'e1g1':'e1h1','e1c1':'e1a1','e8g8':'e8h8','e8c8':'e8a8'}[u]??u);
const canonF=(fen,ep)=>{const p=fen.split(' ');p[2]=p[2].replaceAll('H','K').replaceAll('A','Q').replaceAll('h','k').replaceAll('a','q');if(!ep)p[3]='-';return p.join(' ')};
const sorted=a=>[...a].sort();
const games=[],errors=[],chessdownGameErrors=[];let epF=0,epC=0,plies=0,verifiedF=0,verifiedC=0;
for (const [i,line] of lines('lichess-2013-01-first300.uci').entries()){
 const j=J.fromFen();using w=new W();const f=new F.Board('chess');const c=C.start(518);const sans=[],words=[],ucis=[],stds=[];let cf=true,ff=true;
 try{for(const raw of line.trim().split(/\s+/)){
  const word=j.parseUci(raw);assert.notEqual(word,null);const san=j.toSan(word);const uci=uciWord(word);sans.push(san);words.push(word);ucis.push(uci);stds.push(raw);
  if(ff){let a=f.sanMove(raw);if(a!==san||!f.pushSan(san)){errors.push({game:i,ply:sans.length,san,ffishSan:a});ff=false;}}
  if(cf){const out=c.play(uci);if(out.type!=='played'){chessdownGameErrors.push({game:i,ply:sans.length,reason:out.reason,uci});cf=false;}else if(out.snapshot.live.lastMove.san!==san){chessdownGameErrors.push({game:i,ply:sans.length,why:'SAN mismatch',san,observed:out.snapshot.live.lastMove.san});cf=false;}}
  assert.ok(j.play(word));assert.ok(w.play(word));plies++;
  const expected=canonF(j.toFen(),j.hasLegalEp());
  if(ff&&canonF(f.fen(),j.hasLegalEp())!==expected){errors.push({game:i,ply:sans.length,why:'FEN mismatch',expected,actual:f.fen()});ff=false;}
  if(cf&&canonF(c.snapshot().live.fen,j.hasLegalEp())!==expected){chessdownGameErrors.push({game:i,ply:sans.length,why:'FEN mismatch',expected,actual:c.snapshot().live.fen});cf=false;}
 }
 const expected=canonF(j.toFen(),j.hasLegalEp());if(ff&&j.toFen()!==f.fen())epF++;if(cf&&j.toFen()!==c.snapshot().live.fen)epC++;if(ff)verifiedF++;if(cf)verifiedC++;
 games.push({sans,words,ucis,stds,expected,ep:j.hasLegalEp(),ff,cf});
 }finally{f.delete();}
}
console.log(JSON.stringify({parity:{games:games.length,plies,verifiedF,verifiedC,ffishErrors:errors,chessdownErrors:chessdownGameErrors,ffishRawFenDiffs:epF,chessdownRawFenDiffs:epC}}));
const boards=[];let fCount=0,cCount=0;const boardErrors=[];
for(const [i,line] of lines('samplefen1000.epd').slice(0,256).entries()){
 const fen=line.trim().split(/\s+/).slice(0,4).join(' ')+' 0 1'; const w=W.fromFen(fen); const f=new F.Board('chess',fen);const c=C.fromFen(fen);
 const expected=sorted(Array.from(w.legalMoves(),uciWord));const fs=sorted((f.legalMoves()||'').split(' ').filter(Boolean).map(canonical));const cs=sorted(c.snapshot().live.legalMoves.map(m=>m.uci));
 const fmatch=JSON.stringify(fs)===JSON.stringify(expected)&&f.numberLegalMoves()===expected.length;
 const cmatch=JSON.stringify(cs)===JSON.stringify(expected);
 if(!fmatch||!cmatch)boardErrors.push({i,fen,expected,ffish:fmatch?null:fs,chessdown:cmatch?null:cs});
 if(fmatch)fCount++;if(cmatch)cCount++;
 boards.push({w,f,c,fmatch,cmatch});
}
console.log(JSON.stringify({moveListParity:{positions:boards.length,ffish:fCount,chessdown:cCount,errors:boardErrors}}));
const med=a=>[...a].sort((a,b)=>a-b)[Math.floor(a.length/2)];
function paired(name,entries,repeat=7){const e=Object.entries(entries),times=Object.fromEntries(e.map(([k])=>[k,[]]));let ref;for(let i=0;i<repeat+2;i++)for(let j=0;j<e.length;j++){let [k,fn]=e[(j+i)%e.length];let t=performance.now(),v=fn(),d=performance.now()-t;if(ref===undefined)ref=v;else assert.equal(v,ref,name+' '+k);if(i>=2)times[k].push(d);}console.log(JSON.stringify({name,result:ref,repeats:repeat,timesMs:times,medianMs:Object.fromEntries(Object.entries(times).map(([k,v])=>[k,med(v)]))}));}
if(fCount===256){
 paired('count_only_256x1000',{wasm:()=>{let n=0;for(let i=0;i<1000;i++)for(const b of boards)n+=b.w.countLegalMoves();return n;},ffish:()=>{let n=0;for(let i=0;i<1000;i++)for(const b of boards)n+=b.f.numberLegalMoves();return n;}});
 // Same canonical UCI strings in a fresh JS array, not a typed-list vs borrowed-view comparison.
 paired('owned_canonical_uci_string_array_256x100',{wasm:()=>{let n=0;for(let i=0;i<100;i++)for(const b of boards){const a=Array.from(b.w.legalMoves(),uciWord);n+=a.reduce((s,x)=>s+x.length,0);}return n;},ffish:()=>{let n=0;for(let i=0;i<100;i++)for(const b of boards){const a=b.f.legalMoves().split(' ').filter(Boolean).map(canonical);n+=a.reduce((s,x)=>s+x.length,0);}return n;}});
}
if(cCount===256){
 paired('uci_list_from_rich_snapshot_256x10_different_ownership',{wasm:()=>{let n=0;for(let i=0;i<10;i++)for(const b of boards)n+=Array.from(b.w.legalMoves(),uciWord).reduce((s,x)=>s+x.length,0);return n;},chessdown_rich:()=>{let n=0;for(let i=0;i<10;i++)for(const b of boards)n+=b.c.snapshot().live.legalMoves.map(x=>x.uci).reduce((s,x)=>s+x.length,0);return n;}});
}
for(const [name,fen,reps] of [['start','rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',10],['kiwipete','r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1',3]]){
 using w=W.fromFen(fen);const c=C.fromFen(fen),u=U.createSync(fen);try{paired('native_perft_D4x'+reps+'_'+name,{wasm:()=>{let n=0;for(let i=0;i<reps;i++)n+=Number(w.perft(4));return n;},chessdown:()=>{let n=0;for(let i=0;i<reps;i++)n+=c.perft(4);return n;},ultra:()=>{let n=0;for(let i=0;i<reps;i++)n+=Number(u.perft(4));return n;}});}finally{u.dispose();}
}
if(verifiedF===300){paired('checked_SAN_real300x3_normalized_FEN',{wasm:()=>{let n=0;for(let i=0;i<3;i++)for(const g of games){using w=new W();for(const san of g.sans)w.playSan(san);const end=canonF(w.toFen(),g.ep);assert.equal(end,g.expected);n+=end.length;}return n;},ffish:()=>{let n=0;for(let i=0;i<3;i++)for(const g of games){const f=new F.Board('chess');try{for(const san of g.sans)assert.ok(f.pushSan(san));const end=canonF(f.fen(),g.ep);assert.equal(end,g.expected);n+=end.length;}finally{f.delete()}}return n;},ultra:()=>{let n=0;for(let i=0;i<3;i++)for(const g of games){const u=U.createSync();try{for(const san of g.sans)u.move(san);const end=canonF(u.fen(),g.ep);assert.equal(end,g.expected);n+=end.length;}finally{u.dispose()}}return n;}});}
if(verifiedC===300&&verifiedF===300){paired('checked_UCI_real300_normalized_FEN_chessdown_returns_rich_snapshot',{wasm:()=>{let n=0;for(const g of games){using w=new W();for(const u of g.ucis)assert.ok(w.play(w.parseUci(u)));const end=canonF(w.toFen(),g.ep);assert.equal(end,g.expected);n+=end.length;}return n;},ffish:()=>{let n=0;for(const g of games){const f=new F.Board('chess');try{for(const u of g.stds)assert.ok(f.push(u));const end=canonF(f.fen(),g.ep);assert.equal(end,g.expected);n+=end.length;}finally{f.delete()}}return n;},chessdown_rich:()=>{let n=0;for(const g of games){const c=C.start(518);let out;for(const u of g.ucis){out=c.play(u);assert.equal(out.type,'played');}const end=canonF(out.snapshot.live.fen,g.ep);assert.equal(end,g.expected);n+=end.length;}return n;}});}
for(const b of boards){b.w.free();b.f.delete();}
