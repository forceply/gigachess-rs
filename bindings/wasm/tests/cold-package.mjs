// SPDX-License-Identifier: MIT
import {performance} from "node:perf_hooks";
const engine=process.argv[2], start=performance.now();
let imported, ready, count;
if(engine==="wasm"){
 const m=await import("gigachess-wasm");imported=performance.now();await m.initialize();const b=new m.Board();count=b.countLegalMoves();ready=performance.now();b.zobristBigInt();b.free();
}else if(engine==="js"){
 const m=await import("gigachess");imported=performance.now();const b=m.Board.fromFen();count=b.countLegalMoves();ready=performance.now();await m.ensureMagicTablesLoaded();await m.ensureZobristLoaded();b.zobristBigInt();
}else if(engine==="ultra"){
 const m=await import("ultrachess");imported=performance.now();const b=await m.Chess.create();count=b.moves({raw:true}).length;ready=performance.now();b.hash();b.dispose();
}else throw new Error("Unknown engine");
if(count!==20)throw new Error("Wrong initial move count");
console.log(JSON.stringify({engine,importMs:imported-start,readyMs:ready-start,fullyReadyMs:performance.now()-start,count}));
