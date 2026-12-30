# GigaChess WASM

Optional first-party native GigaChess Rust engine for JavaScript/TypeScript. Experimental release candidate, not yet published. MIT.

Use the pure TypeScript `gigachess` package for a lightweight, immediately usable portable chess rules engine. Use this optional WASM package when repeated move generation, perft and compact checked replay can amortize initialization. Both share Board96 and Move2 wire semantics and preserve native chess/Chess960 rules.

```ts
import { initialize, Board, replayBatch } from "gigachess-wasm";

await initialize(); // Browser fetches the colocated WASM; Node reads local asset.
using board = new Board();
board.playSan("e4");
console.log(board.toFen(), board.zobristBigInt().toString(16));
const moves = new Uint16Array(256);
const n = board.legalMovesInto(moves); // owned stable caller buffer
console.log(moves.slice(0, n));
const endpoints = replayBatch(new Uint16Array([1804, 2356]), new Uint32Array([0, 2]));
console.log(endpoints.length); // 96 bytes
```

No automatic WASM loading on import. Browser can supply precompiled module, bytes, Response, Request or URL to `initialize`; Node can supply Module/BufferSource and offers `initializeSync`. Node >=22.13, ESM/import and CJS/require. Browser serves the generated asset with application/wasm; bundler must copy/retain the colocated asset. Use explicit worker for heavy synchronous replay/perft; no global worker, network or telemetry. Browser CSP must permit Wasm compilation as appropriate. Consumer runtime dependency-free.

Board rules: explicit variant string standard/chess960; `Board.fromFen`, `fromBinary`, `clone`, `loadFen` and `loadBinary` use checked native rules. `play` returns false for illegal Move2, throws TypeError for invalid JS numeric representation; `playSan` throws for illegal SAN. The native null move 0xffff is allowed only if not in check and not generated as a normal legal move. UCI castle representation is canonical king-to-initial-rook, UCI 0000 means pass. SAN maps to native checked rules. No implicit game history: use clone/Board96 snapshots. `replay` and `replayBatch` are transactional, bound inputs/offsets, maintain Board96. Each batch offset range represents a game from the same standard start or supplied Board96; zero-length ranges allowed.

Owned results from `toBinary`, `legalMoves` and `legalMovesInto` survive native memory growth and board disposal. Board objects own native resources, use `using` or `free()`. Explicit perft bound 6 plies; long synchronous workloads should run in a worker. WASM linear memory may retain its grown capacity after freeing objects.

The first pilot measured meaningful speedups for repeated workloads, but mixed cached/cold browser behaviors and payload tradeoffs. No universal fastest statement is made. Full native and package qualification, independent release acceptance and post-publication remeasurement are mandatory before a public performance comparison.
