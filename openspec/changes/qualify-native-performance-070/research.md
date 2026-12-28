# Read-only starting audit — 2026-12-28

## Published source
- Registry index `https://index.crates.io/gi/ga/gigachess`: version 0.6.0 not yanked, MSRV 1.88, checksum `3b09ff077ebd66cddb3a28e73fc522fce514b41f7322c371d50dd74d60deca77`.
- Downloaded actual `.crate` from `https://static.crates.io/crates/gigachess/gigachess-0.6.0.crate`, hashed independently, inspected `.cargo_vcs_info.json` (commit `a3059a2fa81316e9c7fec5fb15c30c68adf66e0c`), compared every extracted `src/*.rs` byte-for-byte to current main `e4354dcfcb418183d16d8e89ea4eacaaa21afa7d`. All identical. Main changes since release are documentation/approval only.
- Public [0.6.0 approval](https://github.com/forceply/gigachess-rs/blob/e4354dcfcb418183d16d8e89ea4eacaaa21afa7d/release-approvals/0.6.0.md) records independent frozen candidate, exact package, four-platform/MSRV contract and old downstream conformance. Package workflow [49686339205](https://github.com/forceply/gigachess-rs/actions/runs/49686339205) passed. Release's public CI [49686339263](https://github.com/forceply/gigachess-rs/actions/runs/49686339263) and later [51569858054](https://github.com/forceply/gigachess-rs/actions/runs/51569858054) have successful Linux and Windows but cancelled hosted macOS; not code test failure, nor green same-commit full matrix. Old private qualification is referenced by the existing public approval; internal raw data remain internal. The published owner disposition accepts limited prior tradeoffs; current campaign must regenerate public reproducible results, not copy internal datasets or claim those tradeoffs no longer exist.

## Verified historical external matrix, not current claims

The [0.2.0 report](https://github.com/forceply/gigachess-rs/blob/e4354dcfcb418183d16d8e89ea4eacaaa21afa7d/benchmarks/competitive/results/release-0.2.0/REPORT.md) and [machine-readable scenarios.tsv](https://github.com/forceply/gigachess-rs/blob/e4354dcfcb418183d16d8e89ea4eacaaa21afa7d/benchmarks/competitive/results/release-0.2.0/scenarios.tsv) were checked independently (`winner` column counts): **488 strict wins, 1 tie, 33 losses, 522 eligible cases** across six runner configurations. Losing winners: Ferrum 11, Shakmaty 9, UltraChess 6, Cozy 4, chess 3. These are benchmark-case counts, not 488 distinct applications. Native state and validation differ by peer.

| Historical operation | Result | Opportunity now |
|---|---|---|
| Trusted native replay | 4/12 wins; Lichess300 0.540–0.597x throughput vs fastest (Shakmaty) across six configs | Remeasure current full caches vs logical positions-only in separate cohorts. 0.6's additive fused replay is not equivalent to the public full-state loop; do not transfer its wins to all lanes. |
| Checked native replay | 10/12; 0.974x Windows and 0.992x x64 PEXT vs Cozy on real corpus | Fused admission/check/state and explicit error ordering. |
| Snapshot | 20/36 wins, 1 tie; ARM and macOS weaknesses down to 0.881x | Separate native copy vs exact wire export/import; investigate stack/code alignment, copy/undo and batches. |
| Bulk perft | 32/36; promotion x64 cells 0.946x/0.954x vs UltraChess | Count-only promotion and quiet depth-two specialization; never equate bulk leaf count with full traversal. |
| Apply children / make-unmake | 35/36, 34/36 respectively; ARM promotion loss 0.954x vs Ferrum; near x64 tactical losses | Real mutation with caches, capture/promotion, castling/EP, undo and no-undo separate. |
| FEN parse/write, SAN parse/render | All historical cells led; old qualification later accepted some small FEN regressions | Current independent measurement, all validation and exact output preserved. |

There is no fresh 0.6.0 six-platform external-peer matrix in current main. The 0.2 results must not be advertised as 0.6 results. Previous 0.6 internal frozen candidate comparisons and public approval establish strong improvement and practical downstream readiness, not absolute peer ranking. Prior strict primitive checks and baseline calibration were sensitive to small code-layout/build/runner noise; re-establish a current noise floor before interpreting small deltas.

## Peer freshness, licenses and comparable tasks
Metadata checked on December 28 through registry index and public repository API; no restricted comparator source read in this audit.

| Reference | Existing matrix | Current metadata | Admission |
|---|---|---|---|
| Shakmaty | 0.30.0 | 0.30.3 / 0.31.0 (Rust 1.97); GPL-3.0 repository | Separate black-box benchmark/test oracle only; never copy source. Test old pinned and current public version under same supported bench toolchain; production MSRV remains 1.88. |
| Cozy Chess | 0.3.4 | 0.3.4 registry; MIT repository | Black-box first; permissive reuse only after exact source/notice approval. |
| chess (Jordan Bray) | 3.2.0 | 3.2.0 registry; MIT repository | Same, compare legal materialization and apply. |
| UltraChess core | `ddc2e95cbf9c401ef9e25534b00481a82fda0448` | public default head same; MIT repository | Respect existing notice/admission, baseline comparison only unless explicit new source admission. |
| Ferrum | `cd46b935e606ad559e88d89642db2d425d4a5872` | public default head same; repository API license null | README/Cargo license inconsistency already recorded; measurement only, no copied implementation. |
| shahmat | not in matrix | 1.0.2 index | Evaluate comparable public API, license and correctness before admission; no source reuse until verified. |

Primary URLs: [Shakmaty](https://github.com/niklasf/shakmaty), [Cozy](https://github.com/analog-hors/cozy-chess), [Chess](https://github.com/jordanbray/chess), [UltraChess](https://github.com/yahorbarkouski/ultrachess), [Ferrum](https://github.com/TheChii/ferrum-movegen), [shahmat](https://crates.io/crates/shahmat). No cross-machine leaderboard. If a peer does not implement a capability (e.g. matching full cached state), mark N/A or compare a normalized output lane; no invented equivalence or omitted losses.

## Current source anchors for experiments
- `src/replay.rs:41–89`: ordinary public trusted replay invokes full `make_move_unchecked` per ply; checked stream calls `play` per word, retains hash at end. Optional `:434–527` observation directory/position/event loops are distinct demand contracts with their own proof/callback semantics. Do not substitute logical state where full caches are promised.
- `src/board.rs:1939–1994,2027–2108`: color/role/feature monomorphization, full Undo then transition undo; `:3341–3397` logical update reuses role planes, `:3404–3470` prepared directory; `:3662–3755` checked fused path has special-case branches and distinct attack routes. Investigate hot-state specialization, branch and instruction footprint before promoting.
- `src/san.rs:255–435`: tolerant SAN parser strips suffix and ignores capture marker in hint loop. By contrast published PgnVault requires strict capture/disambiguation and suffix policy. Its application-independent SAN chess-rule admission should become an upstream shared primitive only if migration preserves strict results and performance. PGN lexical, document and policy ownership remains PgnVault, no dependency cycle.
- `src/fen.rs:61–130,224–292`: ASCII split, direct piece lookup and incremental piece hash already exist; opportunity to measure field scan and combine king/pawn validation/state initialization where safe, not to remove reachable-position and overflow validation. Render has stack byte buffer already.
- `src/attacks.rs:38–47,63–87,195–258`: static native/portable table dispatch already distinguishes compiled-target PEXT and runtime BMI2 detection; actual latency on early AMD differs, measure per CPU before backend policy. Adjacent-blockers fast path may trade branch for memory load. HQ/ray formula already present; compare them on actual occupancy distributions, not empty board only.
- `src/board.rs:4281–4401`: depth-2 leaf sink, copy-make recursion and experimental reusable stack workspace already present; count/observable/full-hash lanes need separate parity. Do not reintroduce previously unqualified speculative optimizations or inflate perft claims.

## Current dependent scope
Public Cargo manifests checked at main: ChessDB 0.5, CBVault 0.9.1, ScidVault 0.3, PgnVault 0.4, PlyByte 0.3 all use GigaChess 0.6.0; ScidVault opts into replay-foundation. Pin an immutable consumer pair at execution time (some branches active), verify only target package entry changes in disposable qualification lock, never change live consumer branches. The 0.6 receipts were for prior consumer versions; reprofile current real call frequency, paired timings, output digests and resource ceilings. PgnVault is particularly important for all downstream PGN paths; do not silo performance work into a duplicated SAN engine.
