import {Board, initialize, initializeSync, initialized, replayBatch, type Variant} from "gigachess-wasm";
const variant: Variant = "chess960";
await initialize();
initializeSync();
if (!initialized()) throw Error("unavailable");
using b = Board.fromFen(undefined, variant);
const words: Uint16Array = b.legalMoves();
const output: Uint8Array = replayBatch(words.subarray(0, 0), new Uint32Array([0,0]), b.toBinary());
const key: bigint = b.zobristBigInt();
const san: string | null = b.toSan(words[0]);
console.log(output.length,key,san);
initializeSync(new Uint8Array(0));
// @ts-expect-error Node initialization requires bytes or typed WebAssembly module.
initializeSync(42);
