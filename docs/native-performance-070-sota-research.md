# Native 0.7 continued SOTA research — source admission and bounded experiments

Owner direction: seek substantial practical performance gains without altering the exact Board96/moves2 contracts, maintained Polyglot/checkers semantics, native legality or error/rollback. Frozen source `7bb04766afe500da81a54acd2f20998c32208ec5` (`src` tree `bb1817a7f9c9c399746c98cd7e95e123987b037a`) remains unchanged while independent experiments run. Existing known Mac timing and resident-PGN query residuals are separately rechecked; no silent acceptance.

## Research basis and clean provenance

* [Niklas Fiekas, *Magic Bitboards* (magics2.pdf)](https://backscattering.de/magics2.pdf): mathematical perfect-hash attack indexing, table size, packing and architecture cost trade-offs. Used only as public conceptual research; no code, magic multipliers or numeric table copied. The original GigaChess-owned deterministic magic generator and independent ray oracle remain the sole data origin.
* [Analog Hors, *Magical Bitboards and How to Find Them*](https://analog-hors.github.io/writing/magic-bitboards/): public explanation of square-specific blocker masks and hash-table locality. Used for conceptual comparison only; no source implementation imported.
* [Rust compiler PGO documentation](https://doc.rust-lang.org/stable/rustc/profile-guided-optimization.html): instrument, train, merge toolchain-matched profile, compile profile-use. Distinguish application code-generation diagnostics from benefits shipped by a source library. No default PGO dependency or crate build requirement.
* [Rust Reference, code-generation attributes](https://doc.rust-lang.org/reference/attributes/codegen.html) and [LLVM Machine Function Splitter RFC](https://lists.llvm.org/pipermail/llvm-dev/2020-August/144092.html): inlining/cold hints alter layout and may hurt unrelated operations; not semantic contracts. Profile evidence and held-out measurements are needed before an annotation change.
* [Arm Neoverse N2 architecture/efficiency overview](https://developer.arm.com/community/arm-community-blogs/b/architectures-and-processors-blog/posts/arm-neoverse-n2-industry-leading-performance-efficiency): architecture-dependent cache, speculation and data-prefetch behavior support portable and ARM calibration rather than optimizing for a single x64 BMI2 host.

No restricted/GPL/unknown source inspected or incorporated. Shakmaty, chess, Cozy, Ultra and Ferrum peer execution remains through existing black-box public API benchmark harness. The user-owned past GigaChess experiment history was checked before choosing hypotheses. Rejected 80/88-byte layouts, SIMD role planes, grouped role decode, sparse deltas, EP/rights shortcuts, pre-mutation checker reconstruction, Hypothetical legality, HQ slider alternatives, previous synthetic PGO and this week's hashless/native PEXT candidates are documented already. We do not repeat them. In particular prior round32 held-out *synthetic* compiler-profile experiment was already done in Nov (`7e8fa0f6`); current diagnostic uses real driver apps and disjoint real games instead.

## Priority 1: cache footprint of portable Magic attack outputs

`eed2e570b3d2cfe9352e8f867a6ff64940cf0834` [52415030854](https://github.com/forceply/gigachess-rs/actions/runs/52415030854). Native legal move generation, SAN candidate discovery, SEE and independent full-state replay occasionally touch slider tables. A square's distinct attack masks are bounded by the product of visible endpoint choices in each direction; rook max 144, bishop fewer than 256. Therefore a byte ordinal suffices after the existing exact own Magic hash, with local dictionary of u64 masks and per-square offsets. An additional dependent read trades memory footprint against latency, so this is an empirical candidate, not an assumed speedup. PEXT path remains dense unchanged; compile-time default portable and ARM use this candidate. No Board/Move ABI, mandatory dependency, runtime allocation or public API change. Build-time exhaustive reconstruction validates every original dense entry and unused hole. Existing bitboard brute-force oracles and full Rust default/all-feature tests gate runtime.

Independent local Rust1.88 generator verified actual payload sizes, excluding unchanged descriptors:

| table | existing bytes | ordinal bytes + masks + offsets |
|---|---:|---:|
| Rook | 819,200 | 142,240 |
| Bishop | 41,984 | 17,312 |
| Total | 861,184 | 159,552 |

81.47% smaller attack data, dense compile-time PEXT remains exactly 819,200 + 41,984B. Hosted paired portable x64/native x64/ARM matrix compares exact selected control (not older release) with same operations and guards. Require material latency/performance benefit and no new regressions; potential reject even if size win. If selected, actual 100k driver workloads and MSRV package on exact source, no compounding with unqualified SAN candidate.

## Priority 2: same-source application PGO as diagnostic, not a published library speed claim

`73155bd30797c3e0054f1ef493ad2dbadf5e15ab` [52415406549](https://github.com/forceply/gigachess-rs/actions/runs/52415406549). Real downstream pinned PlyByte `c1e48a94…` harness contains published PGN streaming/disk/resident, ScidVault and PlyByte profile operations. All unrelated lock rows identical; candidate GigaChess path exact frozen source in both application builds. Public Lichess 2013-01, checksum frozen. Training first4,096 records; held-out next25,000, assert no exact hash duplicate and canonical outputs pinned. Train complete operations across all 7 modes; measure held-out PGN streaming/disk, SCID and durable Balanced with ABBA same machine, hashes, exact reported query/order semantics, RSS and raw timing. Build default and PGO with identical source/toolchain/target/profile/LTO other than profile flags. Record compiler profile count for GigaChess functions only and binary sizes. ARM/x64 separate. Can inform bounded source-level hot/cold/branch choices if a measurable improvement isolates an actual native hot path. Do not advertise PGO-only application result as source-library performance; actual consumer app could opt in separately after qualification. If near-neutral, no further code layout speculation.

## Priority 3: exact sparse reverse SAN slider candidates

`5d3b16b2f24536b04a23fa660164f20903c1018d` [52416288061](https://github.com/forceply/gigachess-rs/actions/runs/52416288061), actual same strict visitor on pinned PgnVault [52416288070](https://github.com/forceply/gigachess-rs/actions/runs/52416288070). Current tolerant and strict SAN parse and render generate full target-board slide attacks then intersect same-role piece origins even if zero or only one geometrically aligned origin exists; queen disambiguation often has no alternate piece. Share one internal native helper using existing owned empty rays + exact between blockers for zero/single candidate, existing established slider backend for multiple. Eliminate unnecessary attack maps, not king safety, legality verification or output disambiguation. No change to direct cache/mover transition. Independent randomized exact intersection proof against prior full attack functions incl sparse, dense, arbitrary hypothetical occupancy and candidate sets. Direct paired portable x64/native/ARM with exact selected control. In separate migrated PgnVault consumer, baseline and candidate both have exact same SAN delegation, whose only difference is the candidate GigaChess path; 100k public games, legal/compact, exact full fingerprint/digest and typed output. Require measurable SAN/real visitor benefit and no material native guard loss.

## Qualification boundaries and remaining residuals

Existing selected-source Mac platform correctness green but first virtual Apple M1 broad timing globally noisy; matched unchanged peers also slower and one stable promotion count 0.9348x [52415480499](https://github.com/forceply/gigachess-rs/actions/runs/52415480499) targeted fresh six ABBA/BAAB blocks. Actual selected driver 100k all four jobs exact reported semantic output parity, x64 PGN resident natural opening e4 0.8788x stable same-engine median (pooled median 34.08→38.68ms, p95 36.22→49.49ms), all-record decode 0.9402x borderline [52415633647](https://github.com/forceply/gigachess-rs/actions/runs/52415633647) targeted repeated fresh x64 (two independent allocations, four blocks). No other broad new source experiment planned until these three hypotheses and actual guards resolve. If candidate optimization is rejected, retain frozen FEN/strict ownership correction source and decide unresolved measurable guard scope with owner. No merge, tag, package release or downstream update.

## Experimental disposition (independently recomputed raw results)

### Portable Magic byte ordinal: REJECT

All three complete correctness and execution runs passed. Table footprint reduction is real but extra dependent table read materially hurts portable/ARM generation; no selection.

- native-magic-ordinal-070-ubuntu-24.04-arm-native SHA `ddfdae253baf8992323fb3fd4181b00c0a08c16a1c0fd21b5cc44bf88b9db03e`; median own ratio 0.9968×; 40/97 nominal gains. Stable material losses: chess960_perft_d3/960_castle=0.9390 (A/A0.998,B/B0.998), chess960_perft_d3/960_start=0.9394 (A/A0.999,B/B0.999), corpus_count/seeded=0.8961 (A/A1.007,B/B1.003), count/endgame=0.9230 (A/A0.999,B/B1.000), count/kiwipete=0.8733 (A/A1.000,B/B1.000), count/middlegame=0.8781 (A/A1.000,B/B1.000), count/promotion=0.8532 (A/A0.999,B/B1.002), count/tactical=0.8848 (A/A1.001,B/B0.999), materialize/middlegame=0.9359 (A/A1.000,B/B1.001), materialize/promotion=0.9174 (A/A1.000,B/B1.000), perft_bulk_d4/endgame=0.9314 (A/A1.000,B/B1.001), perft_bulk_d4/kiwipete=0.8988 (A/A1.000,B/B0.999), perft_bulk_d4/middlegame=0.9053 (A/A1.001,B/B1.001), perft_bulk_d4/promotion=0.9040 (A/A0.999,B/B1.000), perft_bulk_d4/start=0.9326 (A/A1.002,B/B0.999), perft_bulk_d4/tactical=0.9054 (A/A1.000,B/B0.999)
- native-magic-ordinal-070-ubuntu-latest-native SHA `e32fdfd339e715eb6ae54e2f1457f5b0b1762bf68255e8548c6f9e99e422bd05`; median own ratio 0.9872×; 30/97 nominal gains. Stable material losses: apply_children_full/tactical=0.9307 (A/A0.998,B/B0.993), corpus_count/seeded=0.9184 (A/A1.001,B/B1.013), corpus_materialize/seeded=0.9247 (A/A1.006,B/B0.984), count/endgame=0.8919 (A/A1.004,B/B0.995), count/middlegame=0.8808 (A/A0.996,B/B0.999), count/promotion=0.9071 (A/A0.990,B/B1.011), materialize/kiwipete=0.9374 (A/A0.998,B/B0.981), materialize/promotion=0.9340 (A/A0.975,B/B0.987), perft_bulk_d4/kiwipete=0.9394 (A/A1.014,B/B0.994), perft_bulk_d4/middlegame=0.9141 (A/A1.010,B/B1.006)
- native-magic-ordinal-070-ubuntu-latest-portable SHA `edabaf22219fac40ef5d73c288e2784c12f69ad530db7acf92ea94e24cba453a`; median own ratio 0.9919×; 26/97 nominal gains. Stable material losses: count/middlegame=0.9208 (A/A1.001,B/B1.006), count/promotion=0.8709 (A/A0.995,B/B0.987), make_unmake_full/tactical=0.9287 (A/A0.999,B/B0.999), perft_bulk_d4/tactical=0.9394 (A/A1.002,B/B0.991), perft_full_d3/endgame=0.9233 (A/A1.003,B/B1.008), perft_full_d3/kiwipete=0.9261 (A/A0.999,B/B1.003), perft_full_d3/middlegame=0.9060 (A/A1.000,B/B0.999), perft_full_d3/promotion=0.9221 (A/A0.997,B/B0.992), perft_full_d3/tactical=0.9399 (A/A0.998,B/B1.000)

### Sparse SAN shared tolerant/strict candidate: REJECT combined; strict-only subset potential

ARM and Intel portable intended SAN gain, negligible or small beneficial pure PgnVault visitor. AMD native stable severe unrelated repetition_key losses and several make/undo/render regressions. No selection of combined source.

- native-sparse-san-070-ubuntu-24.04-arm-native SHA `5fed69d4615315511e11ecfb6619084d67dfc3b836b187aa0ce2905e4846207d`; median own 1.0001×; stable material losses none; real SAN [('corpus_san_parse', 1.0264), ('corpus_san_render', 1.0549)]
- native-sparse-san-070-ubuntu-latest-native SHA `4f6d5e4009858f38ce27909974fba39f4d7c4006ac7dc120ec00a920019cff61`; median own 1.0006×; stable material losses make_unmake_full/middlegame=0.9369 (A/A1.005,B/B0.984), make_unmake_full/promotion=0.9286 (A/A0.992,B/B0.973), repetition_key/lichess300=0.5497 (A/A0.996,B/B1.000), repetition_key/seeded=0.4560 (A/A0.999,B/B1.018), san_render_native/middlegame=0.9336 (A/A0.995,B/B1.010); real SAN [('corpus_san_parse', 1.0203), ('corpus_san_render', 0.9707)]
- native-sparse-san-070-ubuntu-latest-portable SHA `2fd7f77c5f5f3834313050fdebf90bffb106f4ec3d46a3b0324cf66b54405e5b`; median own 1.0034×; stable material losses none; real SAN [('corpus_san_parse', 1.0606), ('corpus_san_render', 1.0179)]
- Same strict visitor pgnvault-native-sparse-san-ubuntu-24.04-arm, SHA `4a71b3f4d00f115daca7b9217af4997ef127a4d70f9b8c429dfac73df0bb19c9`; 100k exact semantic fingerprint,6,717,385 plies, zero errors/diagnostics. Candidate/control latency [('legal', 0.9559), ('replay-compact', 0.974)].
- Same strict visitor pgnvault-native-sparse-san-ubuntu-latest, SHA `235bd029789466bd4f7db2667ac709221f15eedaba0b53aef346dd3c7dc45d9f`; 100k exact semantic fingerprint,6,717,385 plies, zero errors/diagnostics. Candidate/control latency [('legal', 1.0016), ('replay-compact', 1.0053)].

### Actual application PGO: promising separate optional application-level qualification, NOT source-library improvement

Same frozen source, disjoint public held-out25k games, exact 1,668,537 plies mainline+start digest `74434890c596aad15c9934afdbb6766bedad2bbb31f9a6a481ff253c61a2a7d2`. Both CPU runs green. Meaningful whole-application performance improvement across actual persisted data, query and replay operations; maintain source/portable library neutral. Profile raw Giga symbol block counts are execution-frequency evidence, not timings (hot `Board::play`, `is_pseudo_legal`, `is_legal`). Profiled text size +5.5–5.7%, whole-process RSS generally near unchanged. The following are per-engine same output, paired ratios and complete throughput; not cross-engine ranking.

#### native-current-driver-pgo-070-ubuntu-24.04-arm

SHA `122a9a130b3d3baf132870301806febc671a49dea65ade6ea68cadb0a7bf23c6`.

| mode | stable med speedup | lowest stable (>100μs and controls ±3%) | operation | old ms | PGO ms | PGO games/s | max-RSS median old→PGO MiB |
|---|---:|---|---|---:|---:|---:|---|
| balanced | 1.1041 | /measurements/queries/opening_e4_prepared/preparation_ns 1.057× | /measurements/all_records_mainline_decode_ns | 74.45 | 66.76 | 374,480 | 53.97→54.23 |
| balanced | 1.1041 | /measurements/queries/opening_e4_prepared/preparation_ns 1.057× | /create_and_import_ns | 546.84 | 500.32 | 49,968 | 53.97→54.23 |
| balanced | 1.1041 | /measurements/queries/opening_e4_prepared/preparation_ns 1.057× | /profile_build_ns | 1015.32 | 947.49 | 26,386 | 53.97→54.23 |
| balanced | 1.1041 | /measurements/queries/opening_e4_prepared/preparation_ns 1.057× | /canonical_file_export/write_flush_ns | 269.35 | 228.44 | 109,437 | 53.97→54.23 |
| pgn-disk | 1.2592 | /open_ns 0.996× | /measurements/all_records_mainline_decode_ns | 355.64 | 312.21 | 80,073 | 19.17→19.11 |
| pgn-disk | 1.2592 | /open_ns 0.996× | /index_build_ns | 264.76 | 258.33 | 96,774 | 19.17→19.11 |
| pgn-stream | 1.2205 | /measurements/write_to_hash_sink_ns 1.194× | /measurements/combined_stream_ns | 350.93 | 289.60 | 86,324 | 4.84→4.65 |
| scidvault | 1.3977 | /measurements/queries/all/samples_ns 0.934× | /measurements/all_records_mainline_decode_ns | 138.80 | 96.42 | 259,294 | 275.19→274.78 |
| scidvault | 1.3977 | /measurements/queries/all/samples_ns 0.934× | /fresh_si4_export_ns | 164.60 | 142.33 | 175,642 | 275.19→274.78 |

#### native-current-driver-pgo-070-ubuntu-latest

SHA `bc413bf3d703b94b9266f3e5879c6b0348c6bdff2659f42ceffaff9c9e81ee15`.

| mode | stable med speedup | lowest stable (>100μs and controls ±3%) | operation | old ms | PGO ms | PGO games/s | max-RSS median old→PGO MiB |
|---|---:|---|---|---:|---:|---:|---|
| balanced | 1.0947 | /measurements/queries/opening_e4_prepared/preparation_ns 1.057× | /measurements/all_records_mainline_decode_ns | 61.80 | 56.45 | 442,846 | 55.17→55.55 |
| balanced | 1.0947 | /measurements/queries/opening_e4_prepared/preparation_ns 1.057× | /create_and_import_ns | 576.73 | 532.17 | 46,978 | 55.17→55.55 |
| balanced | 1.0947 | /measurements/queries/opening_e4_prepared/preparation_ns 1.057× | /profile_build_ns | 1186.58 | 1099.75 | 22,732 | 55.17→55.55 |
| balanced | 1.0947 | /measurements/queries/opening_e4_prepared/preparation_ns 1.057× | /canonical_file_export/write_flush_ns | 296.80 | 270.51 | 92,417 | 55.17→55.55 |
| pgn-disk | 1.2652 | /open_ns 1.044× | /measurements/all_records_mainline_decode_ns | 376.24 | 323.85 | 77,195 | 19.68→20.47 |
| pgn-disk | 1.2652 | /open_ns 1.044× | /index_build_ns | 275.91 | 260.91 | 95,819 | 19.68→20.47 |
| pgn-stream | 1.1552 | /measurements/write_to_hash_sink_ns 1.148× | /measurements/combined_stream_ns | 363.79 | 316.53 | 78,981 | 5.89→5.56 |
| scidvault | 1.2543 | /measurements/queries/opening_root_prepared/samples_ns 0.967× | /measurements/all_records_mainline_decode_ns | 131.05 | 94.00 | 265,964 | 276.11→275.75 |
| scidvault | 1.2543 | /measurements/queries/opening_root_prepared/samples_ns 0.967× | /fresh_si4_export_ns | 206.68 | 196.24 | 127,396 | 276.11→275.75 |

Whole-application opt-in only: train application target/profile on representative workload; hold out real data, repeat after every binary/source/toolchain change, validate platform/CPU matrix, exact output and foreground latency/p95, memory and code size; never require PGO to build published library. ARM ScidVault low-level all-query .934x and prepared root slight losses remain disclosed; not a universal improvement.

### Frozen selected source residuals

macOS repeated six blocks: median promotion count .9994x, one isolated stable block .8953x, no continued sustained effect; actual real checked replay1.0021x; broad first M1 run timing unstable including unchanged peers. No source change.

Resident PGN repeat two x64 allocations, all outputs identical. Original ordinary opening e4 slowdown not repeated (medians .9831/1.0471x), decode .992/.9822x. **Prepared opening** residual remains in two allocations: root first after preparation .8912/.8947x and prepared e4 first .8809/.8938x; root first stable material loss 3/4 and4/4 blocks. The public pinned prepared count/stat/page hot metadata operations do not invoke Giga board/replay: PgnVault0.3.2 `crates/pgnvault-driver/src/lib.rs:2465–2517`, ChessDB-exec0.5.0 `crates/chessdb-exec/src/query.rs:2598–2695`, ChessDB0.5.0 `src/query.rs:1389–1429`, PgnVault `record_map.rs:95–138`. Hypothesis code layout/registry path identity, or allocation placement after preparation; not waiver. Same published archive registry vs identical path vs selected source at same normalized path/lock diagnostic [52417946437](https://github.com/forceply/gigachess-rs/actions/runs/52417946437) separately measures original combined and count/stat/page component; first workflow YAML setup failure only fixed by independently tested patch script; no source mutation.

### Follow-on profile-directed single-target pseudo-legal slider check

Owner continuation approval. `3f89e175ecb60838d33ecc7f74ccb088664536ce` [52418094268](https://github.com/forceply/gigachess-rs/actions/runs/52418094268). Actual application profile hot `Board::play`, `is_pseudo_legal` and `is_legal` (counts not timings). Existing `is_pseudo_legal_with_code` known slider source/target materializes full Magic attack set simply to test one bit; exact alignment + BETWEEN[from][to] excludes endpoints and checks path. Thus direct known-target query for bishop/rook/queen, no change to own-piece rejection, capture, castling, source/target validity, promotion, checked rollback or full cache guarantees. Exhaust all relevant blocker subsets × all targets, plus mixed arbitrary occupancy queen parity. Independent native performance matrix and same normalized-path actual selected-vs-new candidate PGN/SCID/PlyByte/CBVault consumer [52418216361](https://github.com/forceply/gigachess-rs/actions/runs/52418216361). No speculative state-transition variants, no publish.
