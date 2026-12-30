// SPDX-License-Identifier: MIT
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {Board,initializeSync,initialized} from "gigachess-wasm";
// Deliberately mutate a disposable in-memory copy; no installed file changes.
const binary=readFileSync(new URL("./dist/gigachess_wasm_bindings_bg.wasm",import.meta.resolve("gigachess-wasm")));
const marker=Buffer.from("0.6.1","ascii");
let matches=0,position=0;
while((position=binary.indexOf(marker,position))!==-1){binary[position+4]=0x32;position+=5;matches++;}
assert.ok(matches>0);
assert.ok(WebAssembly.validate(binary));
assert.throws(()=>initializeSync(binary), /Incompatible GigaChess WASM core: expected 0\.6\.1, got 0\.6\.2/);
assert.equal(initialized(),false);
assert.throws(()=>new Board(),/not initialized/);
console.log(JSON.stringify({mismatchedCoreRejected:true,remainedUninitialized:true}));
