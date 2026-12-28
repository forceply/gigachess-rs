# Native 0.7 baseline calibration — 2026-12-28

Status: **research and qualification in progress**. No release candidate has been selected. No merge, tag or publisher action.

Baseline: actual published `gigachess 0.6.0` archive SHA-256 `3b09ff077ebd66cddb3a28e73fc522fce514b41f7322c371d50dd74d60deca77`, production source identical to current main `e4354dcfcb418183d16d8e89ea4eacaaa21afa7d`. The workload, reference API and peer lock were refreshed in `3d4c58d9`, current benchmark executable-only build at `9c8e7cf4`. [Hosted run 52400290535](https://github.com/forceply/gigachess-rs/actions/runs/52400290535) verifies archive SHA and real corpus SHA, 6 fixed positions, seeded and 300 public real games (18,954 plies), native and supplemental matched-output lanes, and separate snapshots/cold processes. First trial 52399867314 superseded because an unrelated stale auxiliary dump_magics target referenced removed API; current competitive binary explicit. All five completed jobs pass; macOS allocation remains queued at this checkpoint.

Each job builds the same comparative harness against the published archive and source-identical main; captures four counterbalanced A/B process measurements, each operation with five in-process samples. This is a baseline calibration and discrete scenario count, **not** significance claim or universal speed ranking. Peers are the previously admitted Shakmaty 0.30.0, Cozy Chess 0.3.4, chess 3.2.0, UltraChess and Ferrum exact prior pins. Latest Shakmaty 0.31 lane separately pending [52401960044](https://github.com/forceply/gigachess-rs/actions/runs/52401960044). Benchmark-only restricted references are black-box public API use; no source copying or restricted implementation inspection.

## Baseline current competitive measurements

| Runner | Native scenario leads / eligible | Median absolute A/A2 change |
|---|---:|---:|
| ubuntu-24.04-arm-native Neoverse-V3 | 78/89 | 0.42% |
| ubuntu-latest-pext AMD EPYC 9V45 96-Core Processor | 82/89 | 1.68% |
| ubuntu-latest-portable Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz | 87/89 | 0.45% |
| ubuntu-latest-native AMD EPYC 9V74 80-Core Processor | 88/89 | 0.47% |
| windows-latest-native (runner environment recorded) | 83/89 | 3.05% |

**418/445 (93.9%) nominal leads on five completed configurations**. These count scenarios, not applications. No interpolating macOS or undisclosed cells. All losses below (throughput ratio GigaChess/fastest timed peer; <1 means GigaChess slower). Native state/validation requirements are not identical across reference libraries.

### native-070-ubuntu-24.04-arm-native

| Operation | Case | Faster peer | GigaChess / peer |
|---|---|---|---:|
| apply_children_full | promotion | chess | 0.9626 |
| apply_children_full | tactical | ferrum | 0.9988 |
| replay_trusted_native | lichess300 | shakmaty | 0.5800 |
| replay_trusted_native | seeded | shakmaty | 0.8255 |
| snapshot | endgame | ferrum | 0.9768 |
| snapshot | kiwipete | ferrum | 0.9795 |
| snapshot | middlegame | ferrum | 0.9702 |
| snapshot | promotion | ferrum | 0.9788 |
| snapshot | start | cozy | 0.9688 |
| snapshot | tactical | ferrum | 0.9742 |
| snapshot_batch | hot32 | ferrum | 0.9918 |

### native-070-ubuntu-latest-pext

| Operation | Case | Faster peer | GigaChess / peer |
|---|---|---|---:|
| corpus_count | lichess300 | ultra | 0.9143 |
| fen_parse | kiwipete | ultra | 0.9928 |
| fen_parse | promotion | ultra | 0.8495 |
| fen_parse | start | ultra | 0.9413 |
| make_unmake_full | promotion | ultra | 0.9966 |
| replay_trusted_native | lichess300 | shakmaty | 0.4565 |
| snapshot_batch | mixed4096 | ferrum | 0.9725 |

### native-070-ubuntu-latest-portable

| Operation | Case | Faster peer | GigaChess / peer |
|---|---|---|---:|
| replay_trusted_native | lichess300 | shakmaty | 0.6497 |
| replay_trusted_native | seeded | shakmaty | 0.9147 |

### native-070-ubuntu-latest-native

| Operation | Case | Faster peer | GigaChess / peer |
|---|---|---|---:|
| replay_trusted_native | lichess300 | shakmaty | 0.9810 |

### native-070-windows-latest-native

| Operation | Case | Faster peer | GigaChess / peer |
|---|---|---|---:|
| replay_checked_native | lichess300 | cozy | 0.9774 |
| replay_trusted_native | lichess300 | shakmaty | 0.5816 |
| replay_trusted_native | seeded | shakmaty | 0.9754 |
| snapshot | kiwipete | ferrum | 0.9980 |
| snapshot | middlegame | chess | 0.9916 |
| snapshot | promotion | cozy | 0.9996 |

## Matched output is a separate obligation

Real Lichess 300-game replay in the native unchecked loop shows meaningful nominal losses versus Shakmaty on multiple configurations. It must not be misrepresented as universal slower full-state processing. When **both** libraries explicitly return Polyglot and checkers each ply, GigaChess maintains the exact canonical cache with lower measured cost; the matched-output lanes are supplemental and are not counted above. All raw data must remain visible.

| Runner | Polyglot each ply speedup | Polyglot + checkers each ply speedup |
|---|---:|---:|
| ubuntu-24.04-arm-native | 4.50× | 3.53× |
| ubuntu-latest-pext | 3.16× | 2.45× |
| ubuntu-latest-portable | 2.49× | 2.15× |
| ubuntu-latest-native | 5.83× | 4.93× |
| windows-latest-native | 2.94× | 2.52× |

Artifact archives independently downloaded and verified in memory against GitHub artifact SHA-256:

- [native-070-ubuntu-24.04-arm-native / 18094555857](https://github.com/forceply/gigachess-rs/actions/runs/52400290535/artifacts/18094555857): sha256:abbb3c5487bf2f5e4a8cd75331b6bda3b34c1fc06d04a2f81d817a742148cbfb
- [native-070-ubuntu-latest-pext / 18094336183](https://github.com/forceply/gigachess-rs/actions/runs/52400290535/artifacts/18094336183): sha256:099316e78dbc62f72ff1dd3195be1dfd5eee1bd3322ec1b3460e4e2eb0e4b6ea
- [native-070-ubuntu-latest-portable / 18094251656](https://github.com/forceply/gigachess-rs/actions/runs/52400290535/artifacts/18094251656): sha256:6f87b25194d1659109e89550061109b74ddf1666f1f9c6054382aea862bf0f48
- [native-070-ubuntu-latest-native / 18094101507](https://github.com/forceply/gigachess-rs/actions/runs/52400290535/artifacts/18094101507): sha256:ece04fa88a60d96d10bc7ebb83fd3719cdb209815223a77a97ddd42394aa09a1
- [native-070-windows-latest-native / 18092839013](https://github.com/forceply/gigachess-rs/actions/runs/52400290535/artifacts/18092839013): sha256:fe8d906719f89bbc7470b6c2b6b2fe00fb1f331f0c01d85ca11d8e96e7fcdef0

## Independent hypotheses underway

- Strict SAN ownership: [3ec82922](https://github.com/forceply/gigachess-rs/commit/3ec82922) transfers current owner MIT PgnVault's strict grammar/legal admission (source commit `edce31c7878017239302be41d02a2b9857d62b5e`), reuses existing native ray geometry, keeps PGN policy and lexer in PgnVault and tolerant native SAN distinct. 100k+ exact legal SAN/full and fast Board96/rejected suffix rollback over all 960 starts and random games. Linux x64, ARM64, Windows full old suite green on [52400401126](https://github.com/forceply/gigachess-rs/actions/runs/52400401126); macOS queued. Rust 1.88 local check passed.
- Disposable pinned PgnVault 0.4 consumer migration [52400564970](https://github.com/forceply/gigachess-rs/actions/runs/52400564970), 2/2 pass. Same complete legal/compact replay ordered semantic identity over exact Lichess100k, no permanent patches or consumer repository changes. Initial port latency median vs baseline: legal x64 1.0265, ARM64 1.0132; compact x64 0.9976, ARM64 1.0096. RSS x64 1.0032/1.0009, ARM64 1.0. Architectural transfer alone does not justify a claimed performance win.
- Role-hinted strict SAN admission try [52401429886](https://github.com/forceply/gigachess-rs/actions/runs/52401429886) gave nominal x64 legal visitor wins but **failed independent rollback tests**; hinted hashless transition updates a partial hash unlike the existing fast API. Corrected at `b065cabce` to retain exact prior cached values, requalification [52402118916](https://github.com/forceply/gigachess-rs/actions/runs/52402118916) underway. Do not select failing candidate.
- Dynamic-side full state code footprint [52401878545](https://github.com/forceply/gigachess-rs/actions/runs/52401878545) plus standalone portable profile [52402167015](https://github.com/forceply/gigachess-rs/actions/runs/52402167015). Remains an independent experiment. Initial portable profile job hit published Cargo manifest's explicit example target list; isolated profile correction, not runtime waiver.
- Native tolerant SAN parser/render nonmaterializing disambiguation and check-only suffix [52402461281](https://github.com/forceply/gigachess-rs/actions/runs/52402461281), independent source branch; real mainline SAN peer parity before timing. SentinelX access unavailable; separate hosted-only branch from known immutable source, no uncertain local worktree modification.
- Native FEN ASCII→interleaved Polyglot row decode and reuse shared piece-plane update [52402632104](https://github.com/forceply/gigachess-rs/actions/runs/52402632104), no validation, error-order or wire semantics change intended. All retained only after correctness and meaningful paired gains.

Other consumer pins (read-only current main): ChessDB `6e837256d2db3e48835caca8c8af590b62d34292`, CBVault `cc18767e6de210d3113db2244c29d6a616a769ab`, ScidVault `c267f75c526c4a13979539501cde7b677bf372d6`, PlyByte `c1e48a94d69cf13ce845af015b51bbe142011088`. No dependency updates or user private datasets on hosted runners. Downstream non-PgnVault paired current consumer workloads, 1M scale, exact combined candidate qualification and owner sign-off are outstanding.
