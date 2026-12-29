# Equivalent certified replay: performance investigation (not release approval)

All source comparisons use GigaChess 0.6.0 published archive SHA256 `3b09ff077ebd66cddb3a28e73fc522fce514b41f7322c371d50dd74d60deca77` and the preserved correctness-only source tree `7357c7f952d558143d8911a69c47acf054e277e8`. The latter fixes active-castling-rights variant inference, but is not a fully qualified release. No Board96/Move2 representation changes or restricted implementation source were used.

## Equivalent public contracts

Shakmaty 0.31's documented `Position::update_zobrist_hash` is a public incremental API and can return `None`. The benchmark explicitly charges fallback recomputation (none observed). It compares full key plus checkers, actual checked and raw role-aware moves, and complete native packed decode/certification plus refreshed endpoint; raw role-aware native moves are not equivalent to a Move2 stream that must still resolve mover/capture roles. Shakmaty is black-box only.

[Public API comparison, 52455949871](https://github.com/forceply/gigachess-rs/actions/runs/52455949871): 18,954 real/2,048 seeded plies, exact cached key and checkers, zero fallback. Real per-ply ns, GigaChess vs Shakmaty:

| Contract | x64 | ARM64 |
|---|---:|---:|
| Raw trusted | 18.722 / 8.945 | 15.257 / 6.696 |
| Incremental hash | 15.115 / 12.998 | 11.249 / 14.683 |
| Full hash + checkers observed | 19.169 / 16.086 | 15.709 / 19.684 |
| Checked observed | 28.595 / 34.143 | 27.902 / 41.087 |
| Deferred cache + complete endpoint | 16.025 / 9.252 | 12.658 / 7.000 |

[Certified directory comparison, 52460002010](https://github.com/forceply/gigachess-rs/actions/runs/52460002010): 332 games, 21,002 plies, exact full endpoint and callback parity. Existing optional `replay-foundation` directory uses 64 transient role bytes, no new persisted moves; first certification charges checked admission and immutable start/words. Real per-ply ns:

| Contract | x64 | ARM64 |
|---|---:|---:|
| Certified directory repeat, complete endpoint | 4.495 / 9.823 | 7.613 / 7.044 |
| Prepared directory repeat, complete endpoint | 4.539 / 9.823 | 7.823 / 7.044 |
| First certification or peer packed-to-native prep | 11.263 / 35.839 | 14.763 / 36.557 |
| Complete cold packed path | 25.433 / 35.815 | 24.308 / 35.947 |
| Full observed certified callback | 14.709 / 16.514 | 15.523 / 19.904 |

Different machines, CPUs, contracts and runs must not be pooled to claim universal improvement. On ARM the existing directory is modestly behind role-aware native peer after preparation but already wins complete packed-to-endpoint cold and fully observed callback contracts. x64 observed repeat is markedly faster. No downstream integration claim follows automatically.

## Rejected optional one-byte logical role plan

[52462544880](https://github.com/forceply/gigachess-rs/actions/runs/52462544880), immutable `bf888762268e7391705017535cc6311f112e6d33`, source `44a13fcc07a26068744eb61a9e847217f9be4bd3`. Explicit owned per-game allocation of one byte per ply, zero per-replay allocation; immutable certification binds exact start/words. No persistent format or default change. The same callback prefixes were compared after refreshing cached state. Exact parity, 21,002 plies on both hosts. Compared with existing directory using baseline and candidate duplicate controls:

| Workload | x64 | ARM64 |
|---|---:|---:|
| Real repeated endpoint | 1.186x | 1.317x |
| Seeded repeated endpoint | 1.163x | 1.270x |
| Real prepare and endpoint | 0.461x | 0.591x |
| Real full cold | 0.747x | 0.773x |
| Seeded full cold | 0.578x | 0.713x |

Amortization requires approximately five ARM and eight x64 real replays on these hosts, not typical once-through query paths. Stable x64 legacy SAN parse-all guards 0.915–0.929x also prevent promotion. Rejected as release, keep only research branch. Driver default-path comparison 52462544894 cannot demonstrate optional plan's practical benefit since driver does not call it.

## Provenance and boundaries

Public Shakmaty API: https://docs.rs/shakmaty/latest/shakmaty/trait.Position.html#method.update_zobrist_hash (black-box). MIT sources examined at exact revisions: Owlchess `49a184c99035d46048d1ebeb8264828a4728b20b`, Cozy `1d8a04d1510071931132ce11e988ced0d41807c8`, Ultra `ddc2e95cbf9c401ef9e25534b00481a82fda0448`, Disservin/chess-library `19b1ba5988df79135383892bd9c5131a7d2ce7b8`. Existing GigaChess bitplanes, native callback and direct pawn/admission techniques already cover transferable core approaches; roleful peer native moves and persistent mailbox would change representation; no source code copied. Ferrum source not read due unavailable confirmed permissive license. ARM independent-record and constant-side dispatch hypotheses come from general dependency-chain/issue-queue profiling guidance, not restricted chess source. No release or dependency migration authorized by this receipt.

## Actual consumer path audit and paired side specialization

Exact current registry archives were downloaded and checksum-verified against the sparse index: PgnVault-core/driver 0.4.0 (`6f4ff0814d06919a9f4f06d92788814ced55e373c34490f62b793e91d9bfca81`, `3d102b258a1ec73375f5101e5602279931a7bd1f9c06b607dbf7dffba950490f`), CBVault/CBVault-chess 0.9.1, ScidVault 0.3.0, PlyByte/PlyByte-core/PlyByte-native 0.3.0 and ChessDB-exec 0.5.0. All currently pin or resolve GigaChess 0.6.0. PGN driver `walk_mainline_words_for_replay` (lib.rs) and `first_mainline_occurrence` (disk_index.rs) apply `make_move_unchecked` to indexed move words with ordered witnesses, early stop/cancellation; ChessDB `ExactPosition::from_board` requires live checker caches for legal EP identity. A logical-only directory cannot replace these without changed guarantees. PlyByte native line walker chooses `play_checkered` or `play_fast` and errors on illegal records in specified order, including variations. CBVault uses native checked decode. ScidVault uses its own native compressed move validation/reachability proofs and the existing checked event path, not a GigaChess immutable Move2 directory token. No current production consumer uses `replay_positions_directory` or `certify_words_independent`; no real endpoint-only batch adoption identified, so do not add a public batch API merely to win synthetic throughput.

Owned role plan all-driver guard [52462544894](https://github.com/forceply/gigachess-rs/actions/runs/52462544894): all four jobs execute and report exact output parity, but stable residuals include x64 SCID all 0.927x, ARM PGN-resident opening e4 first 0.892x, synthetic comparator classic x64 0.822x and native ARM 0.930x. Rejection remains.

Paired-side candidate [52465026977](https://github.com/forceply/gigachess-rs/actions/runs/52465026977), commit `202571ed15d28c2363243c727ef14aff425a81e2`, source `b420ed3dfcb00185f166e853c3c08e6683a29ec2`: no new public API, allocation or persisted representation. Side chosen once and alternating ordinary transitions specialized; actual turn still written before each callback and exceptional paths retained. Full prefix, cancellation and exact 21,002-plie real/seeded parity on both architectures. Repeat real x64 1.150x unprepared/1.143x prepared and ARM 1.496x/1.556x. Complete cold packed x64 1.027x, ARM 1.058x. However stable old full child-apply guard x64 Kiwipete 0.883x, middlegame 0.904x, promotion 0.542x and ARM certification 0.911x. HOLD; not promoted. Optional feature codegen control [52469050688](https://github.com/forceply/gigachess-rs/actions/runs/52469050688) separately compares exact B and side source under old pre-comparator harness with feature on/off, same lock, identical timed operations and disassembly; no address tuning.

## Real application profile (diagnostic only)

[52465691048](https://github.com/forceply/gigachess-rs/actions/runs/52465691048) current published PGN core/driver 0.4.0, GigaChess0.6, CBVault0.9.1, ScidVault0.3, public PlyByte harness (its existing PGN0.3.2 pin remains). Public 100k Lichess and classic/modern synthetic 100k. ARM six workflows software CPU profile and hardware PMU success; x64 PGN streaming CPU profile worked but cycles unsupported, diagnostic shell append failed on root-owned output file. Corrected x64-only [52468552636](https://github.com/forceply/gigachess-rs/actions/runs/52468552636) preserves sampling and explicitly reports unavailable PMU. Sampling overhead/forced frame pointers and debug lines mean this is not a speed comparison. ARM stream Board::play 7.91% self, Board::is_legal 6.04%; x64 Board::play 10.08%. Actual PGN interchange emitter duplicates `is_legal` followed by checked `play` before already-validated split SAN; remedy belongs to PGNVault, no GigaChess workaround. ARM disk resolver 21.40% self, lexer 16.35%, record mapper 11.99%; inline make_move_fast attribution 4.02%, attackers_to2.53%, rook2.46%, bishop1.68%. SCID opening::first 37.83% self, independent public checked-event hot chain includes 6.49% inline Option event expectation attribution (not proof of branch cost), set_turn4.68%, independent king attack4.46%. CBVault profile sample count only 258/270, insufficient for precise small effects. Root and separate PGNVault agent informed. Narrow GigaChess event-return screen [52468917616](https://github.com/forceply/gigachess-rs/actions/runs/52468917616), actual consumer guard [52468917617](https://github.com/forceply/gigachess-rs/actions/runs/52468917617) pending; source `e6403d3fb6e40c791d0bf85816a409d992700d67` from B only. Shared ordinary admission, direct `MoveEvent` on public ordinary success, cold exception unchanged. No adoption without demonstrated real gain, exact parity and whole-matrix guards.

### Completed profile and direct event screen disposition

Corrected x64 profile 52468552636 completed all six CPU samples (hardware PMU cycles unavailable on host; explicitly reported software measurements only). PGN stream self symbols resolver19.83%, canonical SAN split9.40%, Board::play6.67%, Board::is_legal6.15%; PGN disk resolver22.14%, lexer15.28%, record map14.59%; resident full checked replay11.60%; SCID opening::first38.29%, native decode19.18%. Confirms independent owner-layer removal of duplicate checked PGN emission validation. Diagnostic fractions must not be converted to speedup claims. Whole public application throughput sample includes parser, copying, hashes, allocation, index and query work.

Direct event candidate 52468917616/52468917617: all native correctness and four full driver output sets exact. Actual ARM SCID +6.1% records decode, +7.7–7.8% root/e4 opening sample/preparation; x64 SCID root first +6.1%, combined Elo+e4 samples +9.9%. This is evidence of useful source-level SCID target, but cannot promote: stable x64 Polyglot0.786x, repetition0.824x, mixed snapshot0.857x, ARM PGN resident opening e4 first0.924x/sample0.922x/prep0.899x. These timings are not waived by source scope or correctness.

Paired-side corrected codegen control 52469258834 ([first harness omission 52469050688](https://github.com/forceply/gigachess-rs/actions/runs/52469050688) fixed only declared sparse targets). Old harness does not instantiate any new optional paired methods: both default and feature-on builds B versus side retain identical normalized 71,007 main instructions, all eight named main closure sequences, full-move general sequences 842/896/853/916, is_legal985, play4042, unmake599, perft664 plus helpers. Normalization excludes location addresses/RIP relocations but retains opcodes/operands, symbolic target and intra-function branch offsets. Source canonical mutation is unchanged; symbol locations differ, no algorithmic attribution of reported old-guard timing. Feature-off default timing controls drift substantially, not admissible evidence of apparent wins. Feature-on old child-apply severe loss was not reproduced (start0.980, promotion0.972, others1.036–1.128), but old make/unmake endgame0.802 and promotion0.740 remain stable adverse. HOLD; do not tune addresses or claim reproduced source gain in unrelated lanes.

One final narrower direct event candidate uses shared checked validation with statically specialized result continuation (no intermediate admission tuple); exceptional validator and non-event handling unchanged. Native and real consumer screens pending, source `53ec8a21dce88473374ca99c080aced1fc88d827`, commit `694a131f61d2c4b4815e9bafb5443fc7ce7161db`, [52473577283](https://github.com/forceply/gigachess-rs/actions/runs/52473577283), [52473577366](https://github.com/forceply/gigachess-rs/actions/runs/52473577366). Reject if not materially beneficial in actual use without regressions; no repeated address/layout tuning or release from this receipt.

### Final callback-specialized direct-event disposition: REJECT

Both hosted native jobs [52473577283](https://github.com/forceply/gigachess-rs/actions/runs/52473577283) and two real 100k driver jobs [52473577366](https://github.com/forceply/gigachess-rs/actions/runs/52473577366) completed. Full reported semantic parity, including 21,002 native normalized-move/per-ply hash and cached endpoint comparisons with zero oracle incremental fallback, dedicated replay/event tests and exact PGN/SCID/durable native driver outputs.

The source change did not reproduce the prior direct-event candidate's 6–8% actual SCID improvement. Actual SCID 100k median milliseconds, baseline and callback-specialized candidate:

| Workload | ARM64 | x64 |
|---|---:|---:|
| All mainline record decode | 699.261 → 697.575 (1.002x) | 685.440 → 678.212 (1.011x) |
| Opening e4 samples | 954.883 → 940.747 (1.015x) | 1093.872 → 1089.990 (1.004x) |
| Opening root samples | 917.620 → 909.240 (1.009x) | 1027.255 → 1034.588 (0.993x) |
| Opening e4 preparation | 316.804 → 312.617 (1.013x) | 367.217 → 362.049 (1.014x) |

ARM stable driver guards are near neutral (no stable <0.94x). x64 stable residuals: FEN parse endgame0.899x, promotion0.927x, middlegame0.939x; native EP FEN writing0.920x; seeded directory repeat0.913x, incremental hash0.929x, per-ply Polyglot0.923x; real Extended open0.895x and Elo+e4 first0.930x. Correctness does not justify compromising these guards for ~0–1.5% SCID gains. Reject this source; no new API, release or migration. Preserve all immutable experiments, the published0.6.0 production fallback, and the separate correctness-only active-castling-rights variant inference fix (candidate B remains HOLD pending its own release decision/qualification). No further address/layout tuning. The strongest measured practical near-term optimization is owning-layer removal of redundant PGN export legality checks, while optional consumer PGO has separate held-out scoped evidence and must not become a default or a source-library speed claim.
