# Qualify and optimize native GigaChess Rust 0.7

## Why
The published `gigachess 0.6.0` source (`a3059a2fa81316e9c7fec5fb15c30c68adf66e0c`, registry SHA-256 `3b09ff077ebd66cddb3a28e73fc522fce514b41f7322c371d50dd74d60deca77`) matches every production source file on main `e4354dcfcb418183d16d8e89ea4eacaaa21afa7d`. The latest release added qualified independent forward replay, but the last comprehensive external peer matrix is historical 0.2.0, not a current market comparison. Real downstream workloads evolved substantially. Native full-state replay, mutation, PGN/SAN legal admission, platform-specific move generation and FEN admission deserve a new measured program, not another blind optimization campaign.

## What changes
- Establish reproducible paired 0.6.0/peer qualification on equivalent current operations, both micro and real-corpus, before implementation; see `research.md` for verified starting evidence and `design.md` for concrete experiment order.
- Prioritize high-impact full-state and demand-specific replay/mutation without API ambiguity, then strict SAN resolution shared with PgnVault, then bounded FEN/movegen/SEE/backend work. Eliminate only demonstrably redundant work; retain every observable invariant.
- Test x86-64 portable Magic, optional PEXT both target-feature and runtime-dispatched, ARM64 (including Apple Silicon), and supported Windows/macOS targets. Keep correctness, 96-byte Board96 wire identity, 16-bit moves2, no new mandatory runtime dependency, no GPL source reuse, Rust 1.88 MSRV.
- Compare downstream public released/current pinned revisions of ChessDB, CBVault, ScidVault, PgnVault, PlyByte and where feasible an isolated synthetic BlindBase consumer. No live or private corpus disclosure, no downstream workaround, no timed production service.

## Impact and boundaries
Independent candidate branches; selective promotion only after all output/state/error parity and measured benefit. If public API needs a breaking change, use 0.7.0 and migration guidance per ADR-007; preserve wire contract. No automatic release, peer superiority claim, package publication, or downstream version bump. Prior authorizations for old release do not waive current regressions. Existing changes concerning shared Board, kernel qualification and FEN boundaries remain authoritative; this proposal adds measurable next-version qualification and does not silently archive them.
