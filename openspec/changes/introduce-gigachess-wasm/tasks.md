## 1. Foundation
- [x] 1.1 Bind exact released runtime core without changing native files or crate payload.
- [x] 1.2 Pin compiler and wasm-bindgen CLI/dependencies, audit selected MIT licenses and preserve notices.
- [x] 1.3 Preserve private pilot methodology and data, verify source/registry checksum.

## 2. Implementation
- [x] 2.1 Checked Board96/FEN with explicit variant, legal moves, SAN, null moves and hash/repetition, clone/reset.
- [x] 2.2 Ownership-safe preallocated list, bounded typed inputs and transactional checked variable-length batch replay.
- [x] 2.3 Explicit browser and Node initialization, ESM/CJS/types, single WASM asset, no implicit network.

## 3. Verification
- [x] 3.1 Native/WASM/JS golden vectors, all 960 starts and castling transitions, special/malformed/null tests and real public corpus.
- [x] 3.2 Fresh unpacked npm consumer tests for Node and browser engines, no import-side loading, lifecycle and memory growth safety.
- [x] 3.3 Actual same-workload comparison against exact JS and UltraChess; separate cold cached/uncached, full warm, raw/owned list, SAN, replay, perft, size/memory. Record raw evidence and losses.
- [x] 3.4 Run native no-regression CI and independent archive/provenance checks on x64/ARM; broader browser/mobile qualification honestly tracked.
- [x] 3.5 Release preflight and independent owner approval; tag and npm publish only after authorized; download exact registry artifact and repeat comparison before any public ranking.

Implementation and initial hosted source qualification evidence is recorded in docs/research/WASM-PACKAGE-QUALIFICATION-20261230.md. Canonical archive clean rebuild, final benchmark and verified cross-platform consumers are recorded; all six hosted platform consumers passed, owner-authorized exact archive published and independently remeasured on cloud x64; supplementary hosted registry matrix both x64/ARM SUCCESS and claims stay scoped.
