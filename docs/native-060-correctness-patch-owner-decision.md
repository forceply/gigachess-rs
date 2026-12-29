# GigaChess Rust: owner decision on a correctness-only 0.6.1 (HOLD)

## Defect and affected users

Published `gigachess=0.6.0`, registry archive SHA-256 `3b09ff077ebd66cddb3a28e73fc522fce514b41f7322c371d50dd74d60deca77`, implicitly infers Chess960 when **any** castling right is present and **either** king is off its home square. This is wrong when the displaced king has already lost its rights and the other side retains ordinary castling rights. Actual legal standard-game reproducer:

```rust
use gigachess::{fen::{parse_fen, parse_fen_with_variant}, Variant};
let fen = "rnbqkb1r/ppppp1pp/3n1p2/8/1QP5/5P2/PP1PP1PP/RNBK1BNR b kq - 6 5";
let inferred = parse_fen(fen).unwrap();
let standard = parse_fen_with_variant(fen, Variant::Standard).unwrap();
// On published 0.6.0: inferred.variant() == Variant::Chess960, standard.variant() == Variant::Standard.
// Corrected candidate: inferred.to_board96() == standard.to_board96().
```

Black still has kq, king e8, rooks a8/h8; White's king d1 has no rights. Published baseline [52402632104](https://github.com/forceply/gigachess-rs/actions/runs/52402632104) independently reproduced the variant-only Board96 mismatch in four runner strata. This is byte offset **78** (zero-based) standard0 versus Chess9601; all other bytes and Polyglot/repetition keys match. The downstream consequence is concrete: published ScidVault 0.3.0 `src/codec.rs:1773–1779` rejects inferred Chess960 with `UnsupportedVariant` in SI3/SI4 after implicit FEN setup parsing, so ordinary setup records meeting this condition can be rejected. This was derived from exact published source; an end-to-end targeted SI3/SI4 fixture at the B source is still outstanding, not implied by standard 100k corpus parity. Exact variant identity also matters for ChessDB logical exact-position equality. Explicitly provided variant remains authoritative; plain FEN cannot infer lost Chess960 provenance when all active geometry is Standard-compatible.

## Smallest isolated fix

Candidate B `74046d5bb68a7884af65353ffa346bf6046cee0c`, source tree `7357c7f952d558143d8911a69c47acf054e277e8`, only semantic runtime change in `Board::set_fen_state`:

```diff
- if self.king_index(Color::White.index()) != 4
-     || self.king_index(Color::Black.index()) != 60
+ if (castling & 0b0011 != 0 && self.king_index(Color::White.index()) != 4)
+     || (castling & 0b1100 != 0 && self.king_index(Color::Black.index()) != 60)
```

The existing loop already checks active rook geometry. Neither the no-rights path, hash/checkers maintenance, explicit variant handling, public API, ABI, board/move storage, castling rules nor legality changes. `src/fen.rs` changes documentation only, with shared test vectors and focused regressions outside the runtime. No narrower semantic fix is known that addresses both colors and retains real/explicit Chess960; a broad parser rewrite or downstream special case is not justified. A release from this source must exclude all optional performance experiments and strict SAN additive APIs.

## Exact qualification of B

- [Focused tests](https://github.com/forceply/gigachess-rs/blob/74046d5bb68a7884af65353ffa346bf6046cee0c/tests/fen_active_variant.rs): mirrored inactive king geometry, real game, no-rights setup, true active nonstandard king/rook geometry, explicit Standard rejection, explicit Chess960 preservation. Shared 15-vector TS/Rust fixture includes both colors and variant ambiguity; only offset 78 differs when explicit 960 is requested, exact keys unchanged.
- [52437558069](https://github.com/forceply/gigachess-rs/actions/runs/52437558069), exact B: release all-feature tests and paired native matrix **4/5**. Linux x64 PEXT and portable, ARM64, Windows pass. macOS-15 canceled twice before runner/test steps, not a pass. Dedicated exact B MSRV, release archive/rehearsal and targeted ScidVault setup fixture remain open.
- [52437558093](https://github.com/forceply/gigachess-rs/actions/runs/52437558093), exact B: paired latest Shakmaty0.31/other peers 2/2 x64+ARM execution/parity. Against strongest peer in matched native lanes, B nominally wins 91/95 x64 and 86/95 ARM, geomean 1.556×/1.549×. This measures peer comparisons, not improvement over published GigaChess, not universal superiority or broader whole-app speed.
- [52437558259](https://github.com/forceply/gigachess-rs/actions/runs/52437558259), exact B: 4/4 100k public PGN/SCID/PlyByte and classic/modern synthetic CBVault driver jobs; all reported game counts, mainline identity, ordered query outputs, first IDs, continuations and canonical output bytes exact. Not a claim of every arbitrary annotation or specific variant fixture.
- [52433707838](https://github.com/forceply/gigachess-rs/actions/runs/52433707838) separate same-path control: B's prepared root/e4 aggregate mostly returned to neutral whereas larger strict API candidate retained recurrent regression; do not merge that candidate here.

Execution success is not zero-regression qualification. Raw paired B versus published0.6.0, stable duplicate controls native ±4%, driver ±3% (ratios higher is better):

| Scope | Material residuals |
|---|---|
| x64 current-peer native | FEN parse endgame0.787, promotion0.835, tactical0.843, start0.885, Kiwipete0.892, middlegame0.908; seeded repetition0.714 |
| Linux x64 portable | FEN0.925–0.939; endgame/Kiwipete make-unmake0.933/0.939 |
| Windows x64 native | SAN parse-all0.917–0.931, seeded corpus SAN0.929 |
| ARM64 native / x64 PEXT | No stable <0.94 old-matrix cell at this control threshold |
| x64 real driver | SCID all sample0.886 (0.623→0.703ms), first0.909 (0.644→0.709ms); Balanced root first0.933 (tiny ~3µs query) |
| ARM real driver | PGN resident e4 first0.925 (37.878→40.954ms), Balanced Elo first ~0.940 |
| ARM synthetic comparator | classic/native comparator result4 arm2 median0.923/0.927 (~29–30→32µs); these are reported comparator lanes, not universal regression |

The source necessarily adds active-right guards in FEN. This cannot explain an algorithmic change in unmodified native repetition or SAN; compiler/codegen/allocation effects can contribute, but exact B losses remain measured and cannot be silently waived. No optional plan, side-hoist, event experiments or strict SAN changes in B. The strict SAN and other performance candidates are separate HOLD/rejected research.

## Recommendation

1. **Correctness-only 0.6.1 is justified** because valid ordinary setup games can be rejected or misclassified. Prepare a separate release branch from published source with only B semantic fix and associated docs/regression. Finish exact B macOS, MSRV, targeted SCID SI3/SI4 setup fixture (valid inactive king accepted, actual nonstandard variant still rejected), independent release archive verification. Explicit owner decision on the documented throughput/latency exceptions is required before tag/publication. If no performance exception is acceptable, retain published0.6.0 and HOLD B; don't call a correctness candidate fully qualified. A published patch may be appropriate once these gates and explicit tradeoff decision are satisfied, followed by exact dependency-pin updates and actual consumer testing; this is not authorization.
2. **Do not release 0.7 as a faster engine** from this research program. Current canonical full-state 0.6.0 is already strong in broad matched benchmarks (B source has identical canonical algorithm apart from variant inference). Multiple source experiments provided conditional wins but failed actual guards. Existing optional certified directory API on current release is useful only when safe immutable certification and equivalent observation semantics are genuinely available/amortized. It does not currently power BlindBase production driver replay, and logical-only state is not equivalent to live checkers/legal EP. No new batch or plan API solely for microbench wins.
3. **Practical application gains**, separately qualified: mixed-training optional application PGO ([52449212441](https://github.com/forceply/gigachess-rs/actions/runs/52449212441), [receipt](https://github.com/forceply/gigachess-rs/blob/feat/qualify-consumer-pgo-mixed/docs/consumer-pgo-qualification-receipt.md)) observed PGN combined stream1.137–1.230x, resident decode1.147–1.303x, disk1.093–1.188x, SCID decode1.306–1.393x, Balanced build1.078–1.109x on held-out real x64/ARM, CBVault decode1.126–1.220x synthetic. Text size +7.2–8.2%, RSS approximately neutral, material x64 held-out disk tiny queries still 0.771–0.778x. Opt-in only at application build with its own independent platform/workload profile and parity; not a crate-runtime or default performance claim. No private app changed. Owning-layer PGNVault duplicate export legality check was independently discovered from both actual application profiles; separate PGNVault qualification must establish its exact improvement, not credited to GigaChess.
4. Future optimization must be grounded in a new concrete real hot path/profile and equal-state public contract, not endless placement/codegen experiments. If the main goal is application throughput, profile the actual application after PGN fix and determine whether a certified replay contract can be constructed during existing admission with no redundant validation. Keep Board96/moves2 and full legal EP/checker obligations.

No main merge, version bump, publication, tags or downstream migration performed. Existing published0.6.0 remains current.

## Follow-up exact correctness candidate preparation (still nonpublishing)

Recovered prior independently executed SI4 proof [52404841501](https://github.com/forceply/gigachess-rs/actions/runs/52404841501), earlier isolated correction commit `cfaa8b1930e30b76a077710edef025f3a59ce2d8`: public ScidVault generated an ordinary setup record from the exact legal reproducer plus one legal continuation, copied identical immutable fixture bytes, published0.6.0 rejected the read, older isolated fix accepted exact Board96/Move2. This proves the SI4 impact historically; B-specific final versioned qualification including SI3 is still separate.

Versioned nonpublishing candidate isolated from published main, corrected workflow-only revision `74c6bca0ce7f274dc1b780f5e20b5a57e2b050fe`, exact B source tree `7357c7f952d558143d8911a69c47acf054e277e8`, semantic fix unchanged, version/lock/changelog/focused tests and separate OpenSpec only. [Deterministic package/MSRV rehearsal 52479385203](https://github.com/forceply/gigachess-rs/actions/runs/52479385203) and [exact platform plus public SI3/SI4 proof 52479385206](https://github.com/forceply/gigachess-rs/actions/runs/52479385206) pending. Earlier published-fixture arm 52478589420 correctly rejected all six ordinary inactive-king cases, accepted two no-rights controls and rejected two true-960 controls; B compilation omitted owned build script from sparse checkout, harness-only correction applied. Exact package candidate requires same source checks and owner exception decision described above, no publication. Explicit FEN admission performance research is isolated on separate branch/source, never included in 0.6.1 candidate.

### Exact versioned candidate: all remaining correctness/package gates complete

- [52479385206](https://github.com/forceply/gigachess-rs/actions/runs/52479385206) **5/5 success**, exact `74c6bca0ce7f274dc1b780f5e20b5a57e2b050fe`: Linux x64, ARM64, Windows, macOS-15 default/all-feature release tests, plus public ScidVault0.3.0 SI3/SI4 variant proof. Ten authored fixtures (same bytes baseline/candidate): all six ordinary setup records with inactive displaced king rejected `Unsupported("SCID variant")` by published0.6.0 and accepted with exact Standard Board96 by B; no-rights controls accepted by both, true Chess960 rejected by both. Independent artifact confirms exact B engine revision `74046d5bb68a7884af65353ffa346bf6046cee0c`, same runtime tree as versioned candidate; only version0.6.0 used in test because published ScidVault pins exact0.6.0. All other dependency lock rows equal.
- [52479385203](https://github.com/forceply/gigachess-rs/actions/runs/52479385203) **success**, exact same `74c6bca0`: clean deterministic crate package + byte-identical repack, unpacked archive docs/doctests/all-target and default/all-feature tests, external clean consumer Rust1.97.1 and **MSRV1.88.0**, serial/parallel feature boundaries. Downloaded archive independently verified: **1,434,715 bytes**, **96 files**, all 18 runtime source blobs Git SHA-1 equal exact B source `7357c7f952d558143d8911a69c47acf054e277e8`; crate SHA-256 **`dc43f08badcac0c6141a2a5c599fd639c8c5f75fd837fb7efe8b3eeaca3a8151`**, embedded clean VCS same exact commit. Serial consumer dependency tree only arrayvec; Rayon/crossbeam appear only explicit parallel feature.

This closes remaining correctness/package gaps, not the separately documented measured performance exceptions. Candidate is ready **for owner correctness-only release decision**, no automatic authorization or publication. The versioned candidate is not a 0.7 performance claim; exact archive proof does not imply automatic consumer semver pin convergence.
