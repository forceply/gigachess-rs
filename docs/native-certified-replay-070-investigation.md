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
