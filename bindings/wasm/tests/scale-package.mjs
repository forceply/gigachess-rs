// SPDX-License-Identifier: MIT
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {performance} from "node:perf_hooks";
import assert from "node:assert/strict";
const engine=process.argv[2], total=1_000_000, chunkSize=Number(process.argv[3]??10000);
assert.ok([2000,10000].includes(chunkSize));
let J, replayBatch;
if(engine==="js"){
 const m=await import("gigachess");J=m.Board;
 await m.ensureZobristLoaded();await m.ensureMagicTablesLoaded();
}else if(engine==="wasm"){
 const m=await import("gigachess-wasm");await m.initialize();replayBatch=m.replayBatch;
}else throw Error("unknown engine");
const fixture=readFileSync("scale-fixture.json");
const fixtureSHA256=createHash("sha256").update(fixture).digest("hex");
const games=JSON.parse(fixture).map(g=>({words:Uint16Array.from(g.words),endpoint:Uint8Array.from(Buffer.from(g.endpoint,"base64"))}));
assert.equal(games.length,300);
const chunks=[];
for(let template=0;template<3;template++){const shift=(template*chunkSize)%games.length;
 const selected=Array.from({length:chunkSize},(_,i)=>games[(i+shift)%games.length]);
 const offsets=new Uint32Array(chunkSize+1);
 for(let i=0;i<selected.length;i++)offsets[i+1]=offsets[i]+selected[i].words.length;
 const words=new Uint16Array(offsets[chunkSize]),expected=new Uint8Array(chunkSize*96);
 for(let i=0;i<selected.length;i++){words.set(selected[i].words,offsets[i]);expected.set(selected[i].endpoint,i*96);}
 chunks.push({selected,words,offsets,expected});
}
const run=c=>{
 if(engine==="wasm")return replayBatch(c.words,c.offsets);
 if(engine==="js"){const out=new Uint8Array(c.selected.length*96);for(let i=0;i<c.selected.length;i++)out.set(J.fromMoves2Checked(c.selected[i].words).toBinary(),i*96);return out;}
 throw Error("unknown engine");
};
// Exact byte comparison on every generated endpoint; no records retained.
for(const c of chunks)assert.deepEqual(Buffer.from(run(c)),Buffer.from(c.expected));
global.gc?.();
const base=process.memoryUsage(),start=performance.now();
let maxRss=base.rss,peakArrayBuffers=base.arrayBuffers,maxChunkMs=0,engineMs=0,verifyMs=0,processed=0,plies=0,digest=0;
for(let batch=0;batch<total/chunkSize;batch++){
 const c=chunks[batch%chunks.length],t=performance.now(),out=run(c),done=performance.now();
 engineMs+=done-t;maxChunkMs=Math.max(maxChunkMs,done-t);
 assert.ok(Buffer.from(out.buffer,out.byteOffset,out.byteLength).equals(c.expected));
 verifyMs+=performance.now()-done;
 for(let i=0;i<out.length;i+=96)digest=(digest+out[i+8]+out[i+48]+out[i+80])>>>0;
 processed+=chunkSize;plies+=c.words.length;
 const m=process.memoryUsage();maxRss=Math.max(maxRss,m.rss);peakArrayBuffers=Math.max(peakArrayBuffers,m.arrayBuffers);
}
const elapsed=performance.now()-start;
assert.equal(processed,total);
global.gc?.();const final=process.memoryUsage();
console.log(JSON.stringify({engine,fixtureSHA256,uniqueGames:games.length,processed,plies,chunkSize,engineMs,verifyMs,elapsed,maxChunkMs,baselineRss:base.rss,maxRss,afterGcRss:final.rss,baselineArrayBuffers:base.arrayBuffers,peakArrayBuffers,digest,exactOutput:true}));
