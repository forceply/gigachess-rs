import {Board, initialize, initialized, replayBatch, type Variant} from "gigachess-wasm";
// @ts-expect-error Browser entry deliberately does not offer Node sync initialization.
import {initializeSync} from "gigachess-wasm";
await initialize(new URL("local.wasm", import.meta.url));
await initialize(new Uint8Array(0));
if (!initialized()) throw Error("unavailable");
const variant: Variant="standard", b=Board.fromFen(undefined,variant);
const module=new WebAssembly.Module(new Uint8Array(0));
await initialize(module);
const words:Uint16Array=b.legalMoves();
const result:Uint8Array=replayBatch(words.subarray(0,0),new Uint32Array([0,0]),b.toBinary());
b.free();
console.log(result.length,initializeSync);
