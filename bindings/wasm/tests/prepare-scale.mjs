// SPDX-License-Identifier: MIT
// Prepare reference endpoints in a separate process, so the WASM RSS trial
// does not also warm the independent pure-JS engine.
import {Board, ensureZobristLoaded, ensureMagicTablesLoaded} from "gigachess";
import {readFileSync,writeFileSync} from "node:fs";
import {join} from "node:path";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
await ensureZobristLoaded();await ensureMagicTablesLoaded();
const corpus=readFileSync(join(process.env.GIGACHESS_FIXTURES,"lichess-2013-01-first300.uci"),"utf8").trim().split("\n");
const games=corpus.map(line=>{
 const b=Board.fromFen(),words=[];
 for(const uci of line.trim().split(/\s+/)){const move=b.parseUci(uci);assert.ok(b.play(move));words.push(move);}
 return {words,endpoint:Buffer.from(b.toBinary()).toString("base64")};
});
assert.equal(games.length,300);
const bytes=Buffer.from(JSON.stringify(games));
assert.equal(createHash("sha256").update(bytes).digest("hex"),"b4394812559e279e7a1807504229c7a47d996519024e019c405f23cbb5f15db9");
writeFileSync("scale-fixture.json",bytes);
console.log(JSON.stringify({uniqueGames:games.length,plies:games.reduce((n,g)=>n+g.words.length,0),sha256:createHash("sha256").update(bytes).digest("hex")}));
