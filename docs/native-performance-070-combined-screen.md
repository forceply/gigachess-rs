# Native 0.7 combined screen and actual consumer evidence (not release acceptance)

Immutable source `2cf713325b4adcc936e8278da3f34aa44f6f89d5`; published control gigachess 0.6.0 archive SHA-256 `3b09ff077ebd66cddb3a28e73fc522fce514b41f7322c371d50dd74d60deca77`. The native full matrix [52405357347](https://github.com/forceply/gigachess-rs/actions/runs/52405357347) completed 5/6 configurations; macOS canceled before allocation, **not a pass or waiver**. Candidate contains strict SAN API (own MIT PgnVault), FEN active-right correction and direct Polyglot row decoding. All 5 executed complete correctness and benchmark runs passed; execution success does not establish performance acceptance.

## Paired performance and explicit remaining losses

Ratios >1 mean GigaChess faster. A1/A2 and B1/B2 near 1 are duplicate-arm stability checks, not statistical confidence intervals. Same runner only; different CPU classes are never compared directly. Every raw row retained in workflow artifacts. A nominal >6% own-baseline loss with both duplicate controls within ±4% is a guard investigation, not accepted. Native peer counts are the actual 95 timed same-operation rows per platform; the prior baseline run used 89 due to harness scope evolution, so counts are not combined.

### native-combined-070-ubuntu-24.04-arm-native

- CPU: Neoverse-N2. Own-baseline median 1.0017×; 63/97 nominal wins. Peer wins: **87/95**.
- Paired JSON SHA-256 `81e9d2ec0629449d81b0d02ce47049e725f8b08fe40df3691fe319cc27989974`; peer JSON `f50370214573c08fc7e9fce09b1b229524063d8a8a38c0e4e34d49252dd14c1e`.
- Real corpus corpus_fen_parse_explicit_standard: 1.0326×; duplicate controls 0.9993/0.9979.
- Real corpus corpus_san_parse: 1.0080×; duplicate controls 0.9954/1.0056.
- Real corpus corpus_san_render: 1.0022×; duplicate controls 1.0062/1.0079.
- Real corpus replay_checked_hashless: 1.0103×; duplicate controls 1.0016/1.0030.
- Real corpus replay_checked_native: 1.0007×; duplicate controls 1.0027/1.0016.
- Real corpus replay_trusted_native: 0.9992×; duplicate controls 1.0023/1.0013.
- Cold first useful-call in fresh processes (inside-process ns, not process startup): GigaChess 14251 → 14107; best timed peer shakmaty 15503 ns. Board object sizes `giga=96 shakmaty=136 cozy=104 chess=104 ultra=248 ferrum=88`; not heap/RSS accounting.

All nominal fastest-peer losses:
| operation | case | peer | ratio |
|---|---|---|---:|
| replay_trusted_native | lichess300 | shakmaty | 0.5585 |
| replay_trusted_native | seeded | shakmaty | 0.6789 |
| snapshot | endgame | ferrum | 0.9488 |
| snapshot | kiwipete | ferrum | 0.9404 |
| snapshot | middlegame | ferrum | 0.9424 |
| snapshot | promotion | ferrum | 0.9473 |
| snapshot | start | cozy | 0.9413 |
| snapshot | tactical | ferrum | 0.9476 |

All nominal own-baseline losses exceeding 6%:
| operation | case | ratio | A1/A2 | B1/B2 | controls bounded ±4% |
|---|---|---:|---:|---:|---|

### native-combined-070-ubuntu-latest-native

- CPU: Intel(R) Xeon(R) 6975P-C. Own-baseline median 1.0074×; 63/97 nominal wins. Peer wins: **93/95**.
- Paired JSON SHA-256 `8a14e022f597ccfd69ec0ec310162a907162ddedc849267ec10f4de598086f00`; peer JSON `24f5cc7bd6a32ae53a094db3bf0a1b392d98a5f5bc60171f731ef79b276a6272`.
- Real corpus corpus_fen_parse_explicit_standard: 1.0272×; duplicate controls 0.9867/0.9949.
- Real corpus corpus_san_parse: 1.0208×; duplicate controls 1.0004/0.9990.
- Real corpus corpus_san_render: 0.9895×; duplicate controls 0.9922/0.9975.
- Real corpus replay_checked_hashless: 1.0253×; duplicate controls 0.9984/0.9969.
- Real corpus replay_checked_native: 1.0187×; duplicate controls 1.0051/0.9894.
- Real corpus replay_trusted_native: 1.0035×; duplicate controls 1.0003/0.9905.
- Cold first useful-call in fresh processes (inside-process ns, not process startup): GigaChess 6518 → 8090; best timed peer shakmaty 8132 ns. Board object sizes `giga=96 shakmaty=136 cozy=104 chess=104 ultra=248 ferrum=88`; not heap/RSS accounting.

All nominal fastest-peer losses:
| operation | case | peer | ratio |
|---|---|---|---:|
| replay_trusted_native | lichess300 | shakmaty | 0.6157 |
| snapshot_batch | mixed4096 | ferrum | 0.8556 |

All nominal own-baseline losses exceeding 6%:
| operation | case | ratio | A1/A2 | B1/B2 | controls bounded ±4% |
|---|---|---:|---:|---:|---|
| fen_parse | endgame | 0.8125 | 0.9974 | 0.9997 | yes |
| materialize | endgame | 0.8744 | 0.9973 | 0.7935 | no |
| materialize | kiwipete | 0.9357 | 0.9980 | 0.8837 | no |
| materialize | promotion | 0.8840 | 0.9933 | 0.7892 | no |
| materialize | start | 0.8969 | 1.0100 | 0.8213 | no |
| polyglot_key | seeded | 0.8353 | 1.0039 | 0.9776 | yes |

### native-combined-070-ubuntu-latest-pext

- CPU: INTEL(R) XEON(R) PLATINUM 8573C. Own-baseline median 1.0031×; 55/97 nominal wins. Peer wins: **94/95**.
- Paired JSON SHA-256 `2ce6cd9d9b7f22fdf9f64a2ca36cf38a33dbb64b59dc03b845c43cdb31647fdd`; peer JSON `c6217b29b2d89a542fcf8f09cb0e3a7a42ba3a0a193b0119661a6172db68f6f6`.
- Real corpus corpus_fen_parse_explicit_standard: 1.0543×; duplicate controls 1.0197/0.9805.
- Real corpus corpus_san_parse: 0.9910×; duplicate controls 0.9698/1.0007.
- Real corpus corpus_san_render: 1.0001×; duplicate controls 1.0066/1.0205.
- Real corpus replay_checked_hashless: 1.0464×; duplicate controls 0.9877/0.9478.
- Real corpus replay_checked_native: 1.0734×; duplicate controls 1.0047/0.9463.
- Real corpus replay_trusted_native: 1.0296×; duplicate controls 1.0109/0.9521.
- Cold first useful-call in fresh processes (inside-process ns, not process startup): GigaChess 8442 → 6424; best timed peer shakmaty 10126 ns. Board object sizes `giga=96 shakmaty=136 cozy=104 chess=104 ultra=248 ferrum=88`; not heap/RSS accounting.

All nominal fastest-peer losses:
| operation | case | peer | ratio |
|---|---|---|---:|
| replay_trusted_native | lichess300 | shakmaty | 0.5997 |

All nominal own-baseline losses exceeding 6%:
| operation | case | ratio | A1/A2 | B1/B2 | controls bounded ±4% |
|---|---|---:|---:|---:|---|
| polyglot_key | seeded | 0.9082 | 1.0294 | 0.8900 | no |
| startpos | start | 0.8539 | 0.9368 | 0.7749 | no |

### native-combined-070-ubuntu-latest-portable

- CPU: AMD EPYC 9V45 96-Core Processor. Own-baseline median 1.0009×; 53/97 nominal wins. Peer wins: **86/95**.
- Paired JSON SHA-256 `96d35ec4aa2dbe365ab692bc0526cd4fef289b7e427ed0a85c7a3890cf55d5e2`; peer JSON `777ad0a85ce8012a3c27af8831056200a24e6dcb315b027782756ba6bd988a67`.
- Real corpus corpus_fen_parse_explicit_standard: 1.0599×; duplicate controls 0.9709/1.0176.
- Real corpus corpus_san_parse: 1.0640×; duplicate controls 1.2159/1.0813.
- Real corpus corpus_san_render: 1.0133×; duplicate controls 0.9914/1.0140.
- Real corpus replay_checked_hashless: 1.0006×; duplicate controls 1.0013/1.0049.
- Real corpus replay_checked_native: 0.9827×; duplicate controls 1.0077/0.9661.
- Real corpus replay_trusted_native: 1.0009×; duplicate controls 1.0182/1.0363.
- Cold first useful-call in fresh processes (inside-process ns, not process startup): GigaChess 9379 → 10736; best timed peer shakmaty 11543 ns. Board object sizes `giga=96 shakmaty=136 cozy=104 chess=104 ultra=248 ferrum=88`; not heap/RSS accounting.

All nominal fastest-peer losses:
| operation | case | peer | ratio |
|---|---|---|---:|
| corpus_count | lichess300 | ultra | 0.9654 |
| corpus_fen_parse_explicit_standard | seeded | ultra | 0.9992 |
| replay_trusted_native | lichess300 | shakmaty | 0.4363 |
| replay_trusted_native | seeded | shakmaty | 0.9224 |
| snapshot | kiwipete | ferrum | 0.9762 |
| snapshot | middlegame | ferrum | 0.9995 |
| snapshot | promotion | ferrum | 0.9881 |
| snapshot | start | ferrum | 0.9975 |
| snapshot_batch | hot32 | ferrum | 0.9792 |

All nominal own-baseline losses exceeding 6%:
| operation | case | ratio | A1/A2 | B1/B2 | controls bounded ±4% |
|---|---|---:|---:|---:|---|
| corpus_materialize | seeded | 0.9232 | 0.9320 | 0.8804 | no |
| corpus_uci_sorted | seeded | 0.8536 | 1.0394 | 1.3791 | no |
| perft_full_d3 | tactical | 0.8838 | 0.9969 | 1.2460 | no |
| san_parse_all | kiwipete | 0.8179 | 0.9992 | 1.4476 | no |

### native-combined-070-windows-latest-native

- CPU: Windows runner, see exact environment.txt. Own-baseline median 1.0008×; 52/97 nominal wins. Peer wins: **88/95**.
- Paired JSON SHA-256 `acef58f8a479bcb060032c686b5014182da67feb0301a952e2a5aef0cc916493`; peer JSON `5f72c8f186b701762e5fe6e315977cae24a3b2a09814e73549254fb6e969834e`.
- Real corpus corpus_fen_parse_explicit_standard: 1.0787×; duplicate controls 1.0781/1.0136.
- Real corpus corpus_san_parse: 1.0257×; duplicate controls 1.0024/0.9779.
- Real corpus corpus_san_render: 1.0214×; duplicate controls 1.0320/0.9888.
- Real corpus replay_checked_hashless: 1.1176×; duplicate controls 1.2182/0.9982.
- Real corpus replay_checked_native: 1.3192×; duplicate controls 1.6709/0.9946.
- Real corpus replay_trusted_native: 1.0078×; duplicate controls 1.0411/1.0077.
- Cold first useful-call in fresh processes (inside-process ns, not process startup): GigaChess 21950 → 18300; best timed peer shakmaty 23900 ns. Board object sizes `giga=96 shakmaty=136 cozy=104 chess=104 ultra=248 ferrum=88`; not heap/RSS accounting.

All nominal fastest-peer losses:
| operation | case | peer | ratio |
|---|---|---|---:|
| replay_checked_native | lichess300 | cozy | 0.9694 |
| replay_trusted_native | lichess300 | shakmaty | 0.6103 |
| snapshot | middlegame | ferrum | 0.9960 |
| snapshot | promotion | ferrum | 0.9996 |
| snapshot | start | chess | 0.9992 |
| snapshot | tactical | chess | 0.9996 |
| snapshot_batch | mixed4096 | ferrum | 0.9858 |

All nominal own-baseline losses exceeding 6%:
| operation | case | ratio | A1/A2 | B1/B2 | controls bounded ±4% |
|---|---|---:|---:|---:|---|
| count | kiwipete | 0.8870 | 0.9973 | 0.8304 | no |
| polyglot_key | lichess300 | 0.9138 | 0.8185 | 1.4028 | no |
| repetition_key | lichess300 | 0.8912 | 1.0168 | 0.8151 | no |
| startpos | start | 0.8042 | 1.0058 | 1.4902 | no |

**Aggregate nominal peer leads: 448/475 (94.3%).** Raw native trusted replay differs from full cached-state obligations; these measurements do not establish universal dominance. Remaining stable guard losses: x64 native sparse FEN endgame (~.812×) and seeded cached Polyglot (~.835×). Current provisional runtime rejected as release candidate. The FEN bug fix admitted a loop even with no castling rights; bounded correction `7bb04766afe500da81a54acd2f20998c32208ec5` restores guarded no-rights path, gating king geometry by active side only. Fresh 2× x64/ARM calibration [52408867532](https://github.com/forceply/gigachess-rs/actions/runs/52408867532), not waived.

## Actual driver workload: broader hashless experiment (REJECT, not final combined)

Source `8909e94c` / [52404373255](https://github.com/forceply/gigachess-rs/actions/runs/52404373255). All four executions completed and exact reported output equality verified. The disposable consumer is pinned PlyByte c1e48a94d69cf13ce845af015b51bbe142011088, with published ChessDB0.5.0, CBVault0.9.1, ScidVault0.3.0, PlyByte0.3.0 and PgnVault0.3.2. Candidate differs only in substituted GigaChess source and all unrelated lock entries asserted identical. No production file changed. Synthetic classic CBH and modern 2CBH each 100k records; actual real corpus 100k Lichess, 6,717,385 plies, exact mainline+Board96 SHA `29e24eb5f2edc337a8a397580a5a46bd54198a5cfbf9a0103bc16ca0da59a7f6`. Query totals, first25 IDs and opening counts exact, not whole annotation/metadata parity. PGN stream and all durable profile export bytes `5965e29756496146db5f29c69218b4e76ea1006b790fe808ed337a41ca5e2b7e`; resident export own contract `6d64512c9b984119fe933e69a476ff23a0cf007210d67a4a9b5f3640aa2fa240`. ABBA same runner, baseline-generated immutable inputs, fsync separate, process RSS raw receipts.

### native-consumer-070-ubuntu-24.04-arm-real

Artifact summary SHA-256 `830f95118bb68d8868043ff79cf028337402b4287cacffcafa098cb510c16084`.

| case | stable timing cells >100μs | median ratio | worst stable | best stable |
|---|---:|---:|---|---|
| balanced | 7 | 0.997 | `/create_and_import_ns` 0.986× | `/measurements/queries/opening_e4/samples_ns` 0.998× |
| compact | 13 | 1.003 | `/measurements/queries/white_elo_2500_and_e4/first_after_catalogue_ns` 1.000× | `/measurements/queries/e4/samples_ns` 1.022× |
| extended | 11 | 1.005 | `/measurements/queries/opening_e4_prepared/preparation_ns` 0.994× | `/measurements/queries/opening_root_prepared/preparation_ns` 1.016× |
| pgn-disk | 22 | 0.999 | `/measurements/queries/opening_e4_prepared/first_after_preparation_ns` 0.982× | `/index_build_ns` 1.041× |
| pgn-resident | 13 | 1.003 | `/measurements/queries/opening_root_prepared/first_after_preparation_ns` 0.715× | `/measurements/queries/opening_root/samples_ns` 1.078× |
| pgn-stream | 4 | 1.004 | `/stream_file_copy/write_flush_ns` 0.998× | `/measurements/read_and_digest_excluding_write_ns` 1.004× |
| scidvault | 18 | 0.996 | `/measurements/queries/root/samples_ns` 0.989× | `/measurements/queries/opening_e4/first_after_catalogue_ns` 1.006× |

### native-consumer-070-ubuntu-24.04-arm-synthetic

Artifact summary SHA-256 `d057de3a88b427adc94a253e6ca980b045db83238f89f34e39b1e8fcd18293e3`.

| case | stable timing cells >100μs | median ratio | worst stable | best stable |
|---|---:|---:|---|---|
| classic-cbvault | 21 | 1.014 | `/measurements/all_records_mainline_decode_ns` 0.971× | `/measurements/queries/e4/samples_ns` 1.037× |
| classic-compare | 48 | 1.001 | `/results/0/arms/1/p95_ns` 0.966× | `/results/3/arms/0/p95_ns` 1.027× |
| native-cbvault | 18 | 1.017 | `/open_ns` 0.956× | `/measurements/queries/opening_e4_prepared/preparation_ns` 1.039× |
| native-compare | 50 | 1.004 | `/results/2/arms/0/samples_ns` 0.981× | `/results/1/arms/0/median_ns` 1.185× |

### native-consumer-070-ubuntu-latest-real

Artifact summary SHA-256 `2d7ab15499852c4be23794b3d76c165d5463371485cc8f817dfbf4341584e94c`.

| case | stable timing cells >100μs | median ratio | worst stable | best stable |
|---|---:|---:|---|---|
| balanced | 9 | 0.993 | `/measurements/queries/white_elo_2500_and_e4/samples_ns` 0.962× | `/measurements/all_records_mainline_decode_ns` 1.020× |
| compact | 10 | 1.003 | `/measurements/queries/opening_e4_prepared/preparation_ns` 0.992× | `/measurements/all_records_mainline_decode_ns` 1.029× |
| extended | 9 | 0.998 | `/measurements/queries/white_elo_2500_and_e4/samples_ns` 0.935× | `/measurements/all_records_mainline_decode_ns` 1.009× |
| pgn-disk | 21 | 1.011 | `/open_ns` 0.995× | `/measurements/queries/white_elo_2500/first_after_catalogue_ns` 1.018× |
| pgn-resident | 12 | 0.996 | `/measurements/queries/opening_e4_prepared/preparation_ns` 0.930× | `/measurements/queries/root/samples_ns` 1.006× |
| pgn-stream | 4 | 1.002 | `/stream_file_copy/write_flush_ns` 1.000× | `/measurements/write_to_hash_sink_ns` 1.005× |
| scidvault | 21 | 1.004 | `/measurements/queries/white_elo_2500/samples_ns` 0.863× | `/open_ns` 1.101× |

### native-consumer-070-ubuntu-latest-synthetic

Artifact summary SHA-256 `54be3614dcfde9a3fed61b726d593819488f169a8d1e50dd63ceb46525a58acf`.

| case | stable timing cells >100μs | median ratio | worst stable | best stable |
|---|---:|---:|---|---|
| classic-cbvault | 20 | 0.981 | `/measurements/queries/white_elo_2500_and_e4/first_after_catalogue_ns` 0.901× | `/measurements/queries/opening_root_prepared/first_after_preparation_ns` 1.006× |
| classic-compare | 27 | 1.001 | `/results/0/arms/1/median_ns` 0.944× | `/results/3/arms/0/samples_ns` 1.052× |
| native-cbvault | 9 | 0.990 | `/measurements/queries/root/first_after_catalogue_ns` 0.919× | `/measurements/queries/opening_e4/first_after_catalogue_ns` 1.046× |
| native-compare | 33 | 0.995 | `/results/1/arms/1/samples_ns` 0.977× | `/results/5/arms/0/samples_ns` 1.039× |

Driver comparison corroborates rejecting broad hashless. Near-neutral overall actual performance; stable x64 classic dense e4 .919×, combined Elo/e4 .904×, real SCID white Elo .863×. No claim of performance gain after these regressions. Fresh exact final-selected-source driver workflow must be run after native guard candidate selection. The narrow hashless candidate likewise REJECT (four execution jobs green but stable x64 full endgame apply .857×, full make/unmake .860×, FEN endgame .802×, promotion perft .857×).

## PEXT multiple-aligned-slider screen

Experiment only compile-time x86_64+bmi2+pext multiple aligned slider path uses existing lookup, zero/one and all portable/ARM paths remain unchanged; dense arbitrary-occupancy coordinate oracle added. First two matrix failures were control archive setup only: absent explicit benchmark manifest target and then `scripts/own_magics.rs` required by own build.rs; candidate itself compiled both times. Corrected workflow-only revision `0075ccec9e046216bec90fe95aef846fb9f6a53d` retains exact runtime source tree `1216e9464fa0681def58990a1ba32cf534d3329e`. Retry [52408690329](https://github.com/forceply/gigachess-rs/actions/runs/52408690329) is the bounded final screen, no additional runtime tweaks or suppressed failures.

No merge/tag/version bump/publication, no downstream production migration, no final release acceptance. Mac runner, exact final all-consumer performance, full package/MSRV and scope documentation are explicit remaining gates.


## Final bounded PEXT screen disposition: REJECT

[52408690329](https://github.com/forceply/gigachess-rs/actions/runs/52408690329) two independent x64 runners completed green. The exact control is the combined source `2cf713325b4adcc936e8278da3f34aa44f6f89d5`, not published0.6.0; candidate source tree `1216e9464fa0681def58990a1ba32cf534d3329e`, only compile-time PEXT multiple-aligned path changed. Recomputed all 484 matching rows per runner directly from four raw TSV arms and confirmed all summary ratios. All four arms on both CPU allocations have exact seeded 2,048 and Lichess 18,954 position/move-set/replay parity.

### Model name:                              AMD EPYC 9V74 80-Core Processor

Paired artifact SHA-256 `ae5350ee94a11c6417692162d4935ae6002a0351ace7d2c54708f0e814159736`; 56/97 nominal own-baseline wins, median 1.0008×.

| operation | case | ratio | A1/A2 | B1/B2 |
|---|---|---:|---:|---:|
| apply_children_full | endgame | 0.9483 | 1.0175 | 1.0184 |
| apply_children_full | kiwipete | 1.0929 | 1.0211 | 0.9961 |
| apply_children_full | middlegame | 0.9735 | 1.0175 | 0.9920 |
| apply_children_full | promotion | 1.0467 | 1.0130 | 1.0145 |
| apply_children_full | start | 0.9904 | 1.0087 | 0.9997 |
| apply_children_full | tactical | 1.0842 | 1.0084 | 0.9903 |
| chess960_perft_d3 | 960_castle | 1.0619 | 0.9984 | 0.9988 |
| fen_parse | endgame | 0.9144 | 0.9974 | 1.0026 |
| make_unmake_full | endgame | 1.2734 | 1.0015 | 1.0039 |
| make_unmake_full | kiwipete | 1.1169 | 1.0013 | 1.0103 |
| make_unmake_full | middlegame | 1.1840 | 0.9994 | 1.0001 |
| make_unmake_full | promotion | 1.1440 | 0.9999 | 1.0181 |
| make_unmake_full | start | 0.9851 | 1.0026 | 1.0108 |
| make_unmake_full | tactical | 1.0572 | 0.9981 | 1.0202 |
| materialize | middlegame | 0.9345 | 1.0106 | 1.1520 |
| perft_full_d3 | start | 1.0619 | 0.9910 | 0.9978 |
| replay_checked_hashless | lichess300 | 1.0518 | 0.9511 | 0.9997 |
| replay_checked_hashless | seeded | 1.0316 | 1.0025 | 0.9988 |
| replay_checked_native | lichess300 | 1.0221 | 0.9444 | 0.9995 |
| replay_checked_native | seeded | 1.0011 | 0.9989 | 0.9989 |
| replay_trusted_native | lichess300 | 0.6513 | 0.9642 | 0.9284 |
| replay_trusted_native | seeded | 0.9811 | 0.9764 | 0.9990 |

### Model name:                              Intel(R) Xeon(R) 6975P-C

Paired artifact SHA-256 `add15224a0385a0930fb86c5fa123eb921c6d7389fbac1b9add7c4098cbdbc07`; 72/97 nominal own-baseline wins, median 1.0044×.

| operation | case | ratio | A1/A2 | B1/B2 |
|---|---|---:|---:|---:|
| apply_children_full | endgame | 1.0192 | 0.9912 | 1.0012 |
| apply_children_full | kiwipete | 1.0207 | 1.0070 | 1.0013 |
| apply_children_full | middlegame | 1.0131 | 1.0064 | 0.9903 |
| apply_children_full | promotion | 1.0168 | 0.9927 | 0.9967 |
| apply_children_full | start | 1.0221 | 0.9927 | 1.0026 |
| apply_children_full | tactical | 1.0149 | 0.9890 | 0.9953 |
| corpus_san_parse | seeded | 1.0773 | 0.9975 | 0.9911 |
| fen_parse | endgame | 0.8670 | 0.9922 | 0.9985 |
| fen_parse | kiwipete | 1.1020 | 0.9886 | 1.0001 |
| fen_parse | promotion | 1.0670 | 0.9929 | 0.9957 |
| fen_parse | start | 1.0649 | 0.9966 | 1.0014 |
| fen_parse | tactical | 1.0606 | 0.9868 | 0.9837 |
| make_unmake_full | endgame | 1.0064 | 0.9750 | 1.0078 |
| make_unmake_full | kiwipete | 1.1155 | 0.9974 | 1.0051 |
| make_unmake_full | middlegame | 1.1250 | 0.9858 | 0.9936 |
| make_unmake_full | promotion | 0.9693 | 1.0002 | 0.9942 |
| make_unmake_full | start | 1.0072 | 0.9821 | 1.0225 |
| make_unmake_full | tactical | 1.0675 | 0.9928 | 1.0022 |
| materialize | endgame | 0.8821 | 1.0132 | 1.2692 |
| materialize | promotion | 0.8842 | 0.9727 | 1.2825 |
| materialize | start | 0.9120 | 0.9965 | 1.2185 |
| materialize | tactical | 0.9370 | 1.0044 | 1.1443 |
| polyglot_key | lichess300 | 0.8269 | 1.0292 | 1.4170 |
| polyglot_recompute | lichess300 | 1.0702 | 0.8734 | 1.0007 |
| repetition_key | seeded | 1.3743 | 1.0029 | 0.9739 |
| replay_checked_hashless | lichess300 | 1.0100 | 0.9936 | 0.9964 |
| replay_checked_hashless | seeded | 1.0444 | 1.0004 | 0.9835 |
| replay_checked_native | lichess300 | 1.0127 | 0.9986 | 0.9903 |
| replay_checked_native | seeded | 1.0246 | 0.9796 | 0.9954 |
| replay_trusted_native | lichess300 | 1.0427 | 0.9286 | 0.9936 |
| replay_trusted_native | seeded | 0.9934 | 1.0037 | 0.9908 |
| san_parse_all | endgame | 1.0615 | 0.9908 | 0.9934 |
| san_parse_all | middlegame | 1.0891 | 0.9987 | 0.9867 |
| san_parse_all | promotion | 1.0756 | 0.9882 | 0.9816 |
| san_parse_all | start | 1.1101 | 0.9888 | 0.9992 |
| san_parse_all | tactical | 1.1175 | 0.9940 | 0.9851 |

Both independent CPUs reproduce a stable sparse FEN endgame regression, Intel .867× and AMD .9144×, despite marked make/unmake gains on several cases. AMD native trusted real .6513× has less stable candidate repeats and cannot be attributed with high certainty, but provides no basis to promote the variant. No PEXT variant selection, no further screening; keep portable/ARM and existing PEXT fallback unchanged.

## Revised FEN active-rights fast rejection calibration

[52408867532](https://github.com/forceply/gigachess-rs/actions/runs/52408867532), `7bb04766afe500da81a54acd2f20998c32208ec5`, source tree `bb1817a7f9c9c399746c98cd7e95e123987b037a`. Three fresh allocations complete green and raw 484 rows/runner independently recomputed. Correctness suite and mirrored FEN parity unchanged. Restoring original no-castling early-out with only active-side geometry resolves the specific confirmed FEN and seeded cached Polyglot regressions.

### Model name:                              Neoverse-N2

SHA-256 `d1f0885703464f6d39e0fef8d0f5b384fe2cff63a7698ec537e9b179b246c773`; 58/97 nominal own-baseline wins, median 1.0023×; 86/95 nominal peer leads.

| operation | case | ratio | A1/A2 | B1/B2 |
|---|---|---:|---:|---:|
| corpus_fen_parse_explicit_standard | lichess300 | 1.0339 | 1.0007 | 1.0000 |
| corpus_fen_parse_explicit_standard | seeded | 1.0392 | 0.9998 | 0.9999 |
| fen_parse | endgame | 1.0583 | 1.0014 | 1.0011 |
| fen_parse | kiwipete | 1.1062 | 1.0013 | 0.9870 |
| fen_parse | middlegame | 1.1162 | 1.0006 | 0.9973 |
| fen_parse | promotion | 1.1048 | 1.0025 | 0.9991 |
| fen_parse | start | 1.1302 | 1.0006 | 1.0006 |
| fen_parse | tactical | 1.1214 | 1.0007 | 0.9999 |
| polyglot_key | lichess300 | 1.0205 | 0.9553 | 0.9547 |
| polyglot_key | seeded | 1.0036 | 0.9979 | 0.9979 |
| replay_checked_native | lichess300 | 1.0030 | 1.0026 | 1.0009 |
| replay_checked_native | seeded | 1.0098 | 1.0072 | 0.9980 |
| replay_trusted_native | lichess300 | 0.9995 | 1.0001 | 1.0016 |
| replay_trusted_native | seeded | 1.0015 | 1.0005 | 0.9984 |

### Model name:                              AMD EPYC 7763 64-Core Processor

SHA-256 `47b7e7ef1d7c1368e6e06a7a207f1da3c54803b1a2a54c41dbe7037d8f500821`; 53/97 nominal own-baseline wins, median 1.0021×; 86/95 nominal peer leads.

| operation | case | ratio | A1/A2 | B1/B2 |
|---|---|---:|---:|---:|
| corpus_fen_parse_explicit_standard | lichess300 | 1.0928 | 0.9654 | 1.0130 |
| corpus_fen_parse_explicit_standard | seeded | 1.1060 | 0.9671 | 1.0075 |
| fen_parse | endgame | 1.0985 | 0.9948 | 1.0023 |
| fen_parse | kiwipete | 1.1387 | 1.0022 | 0.9956 |
| fen_parse | middlegame | 1.1398 | 0.9795 | 0.9850 |
| fen_parse | promotion | 1.1255 | 0.9986 | 0.9987 |
| fen_parse | start | 1.0899 | 0.9941 | 1.0035 |
| fen_parse | tactical | 1.1096 | 1.0050 | 0.9754 |
| polyglot_key | lichess300 | 0.8256 | 0.9996 | 0.7229 |
| polyglot_key | seeded | 1.0165 | 1.0408 | 1.0109 |
| polyglot_recompute | lichess300 | 0.8784 | 1.0029 | 1.2267 |
| polyglot_recompute | seeded | 0.8547 | 0.9999 | 1.2768 |
| repetition_key | lichess300 | 0.8917 | 0.9769 | 0.8264 |
| replay_checked_native | lichess300 | 0.9562 | 1.0120 | 0.9828 |
| replay_checked_native | seeded | 0.9526 | 1.0053 | 0.9726 |
| replay_trusted_native | lichess300 | 1.0000 | 0.9901 | 1.0033 |
| replay_trusted_native | seeded | 0.9910 | 0.9967 | 1.0210 |
| snapshot | endgame | 0.6850 | 0.9984 | 0.5203 |
| snapshot | kiwipete | 0.6865 | 0.9968 | 0.5208 |
| snapshot | middlegame | 0.6816 | 1.0008 | 0.5179 |
| snapshot | promotion | 0.6852 | 1.0000 | 0.5205 |
| snapshot | start | 0.6846 | 0.9984 | 0.5250 |
| snapshot | tactical | 0.6847 | 1.0000 | 0.5205 |
| snapshot_batch | mixed4096 | 0.8142 | 0.9939 | 1.0161 |

### Model name:                              AMD EPYC 9V74 80-Core Processor

SHA-256 `1f28e7077f19055075d308138f8c3d3e3907f5b1aa7619bd54470d5ab3441513`; 46/97 nominal own-baseline wins, median 0.9995×; 89/95 nominal peer leads.

| operation | case | ratio | A1/A2 | B1/B2 |
|---|---|---:|---:|---:|
| corpus_fen_parse_explicit_standard | lichess300 | 1.0731 | 1.0018 | 1.0008 |
| corpus_fen_parse_explicit_standard | seeded | 1.0829 | 0.9963 | 1.0048 |
| fen_parse | endgame | 1.1765 | 0.9653 | 0.9908 |
| fen_parse | kiwipete | 1.0794 | 0.9914 | 0.9288 |
| fen_parse | middlegame | 1.1414 | 1.0103 | 0.9865 |
| fen_parse | promotion | 1.2180 | 1.0023 | 0.9986 |
| fen_parse | start | 1.1545 | 0.9910 | 0.9881 |
| fen_parse | tactical | 1.1662 | 0.9652 | 1.0106 |
| polyglot_key | lichess300 | 1.0096 | 1.0069 | 1.0154 |
| polyglot_key | seeded | 1.0066 | 0.9958 | 0.9999 |
| replay_checked_native | lichess300 | 1.0001 | 0.9955 | 0.9855 |
| replay_checked_native | seeded | 0.9984 | 0.9969 | 1.0026 |
| replay_trusted_native | lichess300 | 0.9710 | 0.9885 | 1.0101 |
| replay_trusted_native | seeded | 0.9940 | 0.9991 | 1.0077 |
| snapshot | endgame | 0.4298 | 0.9945 | 3.6664 |
| snapshot | kiwipete | 0.4380 | 0.9982 | 3.5666 |
| snapshot | middlegame | 0.4385 | 0.9973 | 3.5675 |
| snapshot | promotion | 0.4346 | 1.0000 | 3.6066 |
| snapshot | start | 0.4395 | 1.0027 | 3.5735 |
| snapshot | tactical | 0.4096 | 1.0000 | 3.8603 |

Revised FEN real-corpus gains 3.39–9.28%, fixed sparse endgame 5.83–17.65%, seeded cached Polyglot all near/improved. One candidate guard remains: AMD7763 exact preallocated mixed4096 native snapshot batch .8142×, duplicate controls .9939/1.0161. Other nominal snapshot losses have highly unstable duplicate controls, as do unconfirmed cache-key tails. Runtime Board96 96-byte layout, 32-byte alignment, derived Copy/Clone and codec unchanged. Bounded same-source measurement-only tests: original comparative benchmark 12 ABBA/BAAB independent process blocks ×2 native runners [52410619670](https://github.com/forceply/gigachess-rs/actions/runs/52410619670), separate fixed cache-line placement/explicit Standard input/byte-key+ownership diagnostic 6 ABBA/BAAB blocks ×2 native runners [52410744915](https://github.com/forceply/gigachess-rs/actions/runs/52410744915). Keep full actual selected-source downstream matrix staged pending final guard disposition; no qualification waiver.

## Snapshot residual disposition: ACCEPT for downstream qualification (not release)

Both measurement-only workflows completed 2/2 green on exact unchanged native source bb1817a7f9c9c399746c98cd7e95e123987b037a. Original comparative benchmark unchanged [52410619670](https://github.com/forceply/gigachess-rs/actions/runs/52410619670): 12 ABBA/BAAB blocks per allocation, each 4 fresh process executions. Separately fixed placement [52410744915](https://github.com/forceply/gigachess-rs/actions/runs/52410744915) 6 blocks per allocation with safe owned 64-byte aligned heaps, native 96-byte Board stride, source/destination 0/32 cache-line offsets, explicit known Standard FENs, copied complete Board96 bytes and keys, independent ownership after destination mutation. No runtime source change; raw ratios independently recomputed from all TSVs.

### native-snapshot-control-070-ubuntu-latest-native-a (Model name:                              AMD EPYC 9V45 96-Core Processor)

SHA-256 `561f76331fbc19ce8eec07bf42140a6f75316ac19c148cfbfa74b21373e3e987`.

| case | median ratio | range | median A/A | median B/B | stable >6% losses | identity |
|---|---:|---|---:|---:|---:|---|
| hot32 | 1.00036 | 0.9202–1.0358 | 0.9865 | 0.9884 | 0 | original peer fixture |
| mixed4096 | 1.02920 | 0.8208–1.2073 | 1.0237 | 0.9836 | 0 | original peer fixture |

### native-snapshot-control-070-ubuntu-latest-native-b (Model name:                              Intel(R) Xeon(R) 6973P-C)

SHA-256 `d116aa7f6db1100729465ae0e2eb2ce781007bb1c7ba4cb37ce487a98466ba0d`.

| case | median ratio | range | median A/A | median B/B | stable >6% losses | identity |
|---|---:|---|---:|---:|---:|---|
| hot32 | 1.00015 | 0.9828–1.0178 | 1.0007 | 1.0002 | 0 | original peer fixture |
| mixed4096 | 0.99842 | 0.9973–1.0231 | 1.0001 | 0.9998 | 0 | original peer fixture |

### native-snapshot-placed-070-ubuntu-latest-native-a (Model name:                              AMD EPYC 9V74 80-Core Processor)

SHA-256 `60c1abea1473a12815d158cff4d22e04d4ef326c36e705fccaa337beb1a24887`.

| case | median ratio | range | median A/A | median B/B | stable >6% losses | identity |
|---|---:|---|---:|---:|---:|---|
| hot32-00 | 1.00001 | 0.9969–1.0015 | 1.0003 | 1.0006 | 0 | ['0', '0', 'bd75c514917d4626'] |
| hot32-01 | 0.99979 | 0.9983–1.0011 | 1.0008 | 1.0011 | 0 | ['0', '32', 'bd75c514917d4626'] |
| hot32-10 | 1.00010 | 0.9982–1.0006 | 0.9997 | 0.9997 | 0 | ['32', '0', 'bd75c514917d4626'] |
| hot32-11 | 0.99945 | 0.9919–1.0002 | 0.9997 | 0.9996 | 0 | ['32', '32', 'bd75c514917d4626'] |
| mixed4096-00 | 1.00221 | 0.9924–1.0140 | 1.0021 | 1.0188 | 0 | ['0', '0', '296c52c80182fd2d'] |
| mixed4096-01 | 0.97110 | 0.8051–1.0454 | 0.9705 | 1.0412 | 0 | ['0', '32', '296c52c80182fd2d'] |
| mixed4096-10 | 1.00421 | 0.9906–1.0126 | 1.0023 | 1.0178 | 0 | ['32', '0', '296c52c80182fd2d'] |
| mixed4096-11 | 1.00383 | 0.9935–1.0111 | 1.0064 | 1.0175 | 0 | ['32', '32', '296c52c80182fd2d'] |

### native-snapshot-placed-070-ubuntu-latest-native-b (Model name:                              AMD EPYC 7763 64-Core Processor)

SHA-256 `58b3f6eccc0ffe6cf2ea4e3772508ffe21f98f2782352808d4d5ee9a5cb1f9a6`.

| case | median ratio | range | median A/A | median B/B | stable >6% losses | identity |
|---|---:|---|---:|---:|---:|---|
| hot32-00 | 1.00029 | 0.9990–1.0014 | 1.0009 | 1.0003 | 0 | ['0', '0', 'bd75c514917d4626'] |
| hot32-01 | 0.99918 | 0.9312–1.0512 | 0.9998 | 1.0003 | 0 | ['0', '32', 'bd75c514917d4626'] |
| hot32-10 | 0.99996 | 0.9990–1.0011 | 1.0008 | 1.0002 | 0 | ['32', '0', 'bd75c514917d4626'] |
| hot32-11 | 1.00039 | 0.9977–1.0017 | 1.0003 | 0.9996 | 0 | ['32', '32', 'bd75c514917d4626'] |
| mixed4096-00 | 0.99633 | 0.9895–1.0327 | 0.9998 | 1.0135 | 0 | ['0', '0', '296c52c80182fd2d'] |
| mixed4096-01 | 0.99575 | 0.9840–1.0407 | 0.9931 | 1.0218 | 0 | ['0', '32', '296c52c80182fd2d'] |
| mixed4096-10 | 1.00048 | 0.9859–1.0276 | 1.0034 | 1.0133 | 0 | ['32', '0', '296c52c80182fd2d'] |
| mixed4096-11 | 0.99975 | 0.9922–1.0297 | 1.0003 | 1.0135 | 0 | ['32', '32', '296c52c80182fd2d'] |

No stable material losses in any of 48 original snapshot case-blocks or 96 controlled placement case-blocks; the original AMD7763 .8142× mixed batch loss did not reproduce, including on another AMD7763 with each controlled offset .99575–1.00048×. Exact ownership, Board96 native size/alignment and semantic digest passed. Variable allocation/measurement effects remain visible and are not concealed. The data support advancing this exact revised source, not asserting any snapshot speedup.

Selected-source full actual driver qualification [52411144176](https://github.com/forceply/gigachess-rs/actions/runs/52411144176), workflow-only commit `4997b45230a3d496c1113a323889b9c6105236aa`; remaining platform lanes portable x64, PEXT, Windows/macOS [52411272145](https://github.com/forceply/gigachess-rs/actions/runs/52411272145); strict migrated pinned PgnVault100k [52411272239](https://github.com/forceply/gigachess-rs/actions/runs/52411272239); nonpublishing package deterministic rehearsal and Rust1.88 external consumer [52411272267](https://github.com/forceply/gigachess-rs/actions/runs/52411272267), workflow-only commit `df2c6e1a9728a4a3a15a3db5d21fbe865a00f4c8`, exact same source tree. No release or owner waiver.

## Selected source validation: current comparator, package, strict PgnVault and synthetic consumer matrix

Exact selected runtime tree `bb1817a7f9c9c399746c98cd7e95e123987b037a`. Selected comparisons use immutable published0.6.0 control and current Shakmaty0.31 shared harness lock; historical .30 and new current .31 comparisons remain separate. All matched raw TSV rows independently recomputed. Remaining native platform and real all-driver runs still pending at this checkpoint; this is not a release acceptance.

### native-selected-070-ubuntu-latest-pext

SHA-256 `d7522dc850feec73a2f3051f45afc4ca5eef19a235e823c238d108112a58d942`.

Model name:                              AMD EPYC 9V74 80-Core Processor. Own-baseline 47/97 nominal wins and median 0.9995×; fastest-peer leads 95/95.

All nominal fastest-peer losses:
| operation | case | peer | ratio |
|---|---|---|---:|

All nominal own-baseline losses >6% and target real operations:
| operation | case | ratio | A1/A2 | B1/B2 |
|---|---|---:|---:|---:|
| corpus_fen_parse_explicit_standard | lichess300 | 1.0426 | 0.9925 | 1.0288 |
| corpus_san_parse | lichess300 | 1.0159 | 1.0045 | 1.0091 |
| corpus_san_render | lichess300 | 0.9987 | 0.9961 | 0.9895 |
| corpus_san_render | seeded | 0.8222 | 1.0022 | 0.7262 |
| count | promotion | 0.9251 | 0.9987 | 1.1264 |
| replay_checked_hashless | lichess300 | 0.9674 | 0.9993 | 0.9991 |
| replay_checked_native | lichess300 | 0.9842 | 0.9828 | 0.9829 |
| replay_trusted_native | lichess300 | 0.9886 | 1.0047 | 1.0023 |

Matched per-ply state obligations (same CPU, actual timed ns/ply):
| operation | library | ns/ply |
|---|---|---:|
| replay_polyglot_and_checkers_each_ply | giga_full | 8.3564 |
| replay_polyglot_and_checkers_each_ply | shakmaty_full | 41.7981 |
| replay_polyglot_each_ply | giga_hashed | 6.7797 |
| replay_polyglot_each_ply | shakmaty_hash | 37.8511 |

### native-selected-070-ubuntu-latest-portable

SHA-256 `428404a7b88903cb24856da71252ee8188469560cbffa31478e98d5e0c7bb7ee`.

Model name:                              AMD EPYC 7763 64-Core Processor. Own-baseline 49/97 nominal wins and median 1.0002×; fastest-peer leads 90/95.

All nominal fastest-peer losses:
| operation | case | peer | ratio |
|---|---|---|---:|
| materialize | promotion | ultra | 0.9467 |
| replay_trusted_native | lichess300 | shakmaty | 0.5642 |
| replay_trusted_native | seeded | shakmaty | 0.9605 |
| snapshot | kiwipete | chess | 0.9989 |
| snapshot_batch | hot32 | ferrum | 0.9149 |

All nominal own-baseline losses >6% and target real operations:
| operation | case | ratio | A1/A2 | B1/B2 |
|---|---|---:|---:|---:|
| corpus_fen_parse_explicit_standard | lichess300 | 1.0791 | 1.0018 | 1.0000 |
| corpus_san_parse | lichess300 | 0.9556 | 1.0002 | 0.9884 |
| corpus_san_render | lichess300 | 1.0009 | 1.0003 | 0.9994 |
| materialize | endgame | 0.9323 | 0.9850 | 1.1333 |
| replay_checked_hashless | lichess300 | 0.9928 | 1.0050 | 1.0061 |
| replay_checked_native | lichess300 | 0.9828 | 1.0025 | 1.0469 |
| replay_trusted_native | lichess300 | 1.0070 | 0.9959 | 0.9979 |

Matched per-ply state obligations (same CPU, actual timed ns/ply):
| operation | library | ns/ply |
|---|---|---:|
| replay_polyglot_and_checkers_each_ply | giga_full | 23.2627 |
| replay_polyglot_and_checkers_each_ply | shakmaty_full | 53.1536 |
| replay_polyglot_each_ply | giga_hashed | 18.6662 |
| replay_polyglot_each_ply | shakmaty_hash | 49.1909 |

### native-selected-070-windows-latest-native

SHA-256 `d5a62d20e3b2941cf9b906d10e859116220a8935ac706a916282a17a54634e31`.

See environment.txt. Own-baseline 76/97 nominal wins and median 1.0191×; fastest-peer leads 88/95.

All nominal fastest-peer losses:
| operation | case | peer | ratio |
|---|---|---|---:|
| replay_checked_native | lichess300 | cozy | 0.9787 |
| replay_trusted_native | lichess300 | shakmaty | 0.5939 |
| snapshot | endgame | ferrum | 0.9872 |
| snapshot | middlegame | ferrum | 0.9996 |
| snapshot | promotion | ferrum | 0.9960 |
| snapshot | start | cozy | 0.8643 |
| snapshot_batch | mixed4096 | ferrum | 0.9289 |

All nominal own-baseline losses >6% and target real operations:
| operation | case | ratio | A1/A2 | B1/B2 |
|---|---|---:|---:|---:|
| corpus_fen_parse_explicit_standard | lichess300 | 1.0340 | 0.9917 | 1.0119 |
| corpus_san_parse | lichess300 | 1.0242 | 0.9948 | 0.9924 |
| corpus_san_render | lichess300 | 1.0199 | 1.0092 | 1.0026 |
| replay_checked_hashless | lichess300 | 0.9877 | 1.0038 | 1.0038 |
| replay_checked_native | lichess300 | 1.0068 | 1.0020 | 1.0032 |
| replay_trusted_native | lichess300 | 1.0042 | 1.0101 | 1.0077 |
| snapshot | start | 0.8523 | 1.0089 | 1.3532 |
| snapshot_batch | mixed4096 | 0.8924 | 1.2596 | 1.0105 |

Matched per-ply state obligations (same CPU, actual timed ns/ply):
| operation | library | ns/ply |
|---|---|---:|
| replay_polyglot_and_checkers_each_ply | giga_full | 21.7903 |
| replay_polyglot_and_checkers_each_ply | shakmaty_full | 55.3306 |
| replay_polyglot_each_ply | giga_hashed | 17.1780 |
| replay_polyglot_each_ply | shakmaty_hash | 50.4306 |

### pgnvault-native-selected-ubuntu-24.04-arm

SHA-256 `ca75cd85f4ab11ee63976f159c390cee369142fd5f4b547650c31086e44f9c26`.

- legal: baseline 326912688 ns, selected 332051534 ns, selected/baseline latency 1.01572×; exact identity `{'games': 100000, 'plies': 6717385, 'errors': 0, 'diag_count': 0, 'fingerprint': 14859471912084667124, 'semantic_digest': 8111488830692278024}`.
- replay-compact: baseline 988477374 ns, selected 996971410 ns, selected/baseline latency 1.00859×; exact identity `{'games': 100000, 'plies': 6717385, 'errors': 0, 'diag_count': 0, 'fingerprint': 14859471912084667124, 'semantic_digest': 8111488830692278024}`.

### pgnvault-native-selected-ubuntu-latest

SHA-256 `8a15ce737159c61c95b8557ec6076026d79a54d2829e60f41d1d1ad3356cbff7`.

- legal: baseline 412525520 ns, selected 423069945 ns, selected/baseline latency 1.02556×; exact identity `{'games': 100000, 'plies': 6717385, 'errors': 0, 'diag_count': 0, 'fingerprint': 14859471912084667124, 'semantic_digest': 8111488830692278024}`.
- replay-compact: baseline 1225322650 ns, selected 1205010252 ns, selected/baseline latency 0.98342×; exact identity `{'games': 100000, 'plies': 6717385, 'errors': 0, 'diag_count': 0, 'fingerprint': 14859471912084667124, 'semantic_digest': 8111488830692278024}`.

### selected-current-shakmaty031-ubuntu-24.04-arm-native

SHA-256 `df14e58c6de25ae97fc7dadf40756ac7ff4359f76fe95942b66ab60587fde76d`.

Model name:                              Neoverse-N2. Own-baseline 51/97 nominal wins and median 1.0004×; fastest-peer leads 86/95.

All nominal fastest-peer losses:
| operation | case | peer | ratio |
|---|---|---|---:|
| replay_trusted_native | lichess300 | shakmaty | 0.4397 |
| replay_trusted_native | seeded | shakmaty | 0.7573 |
| snapshot | endgame | ferrum | 0.9526 |
| snapshot | kiwipete | chess | 0.9440 |
| snapshot | middlegame | ferrum | 0.9428 |
| snapshot | promotion | ferrum | 0.9472 |
| snapshot | start | ferrum | 0.9575 |
| snapshot | tactical | ferrum | 0.9525 |
| snapshot_batch | mixed4096 | ferrum | 0.8527 |

All nominal own-baseline losses >6% and target real operations:
| operation | case | ratio | A1/A2 | B1/B2 |
|---|---|---:|---:|---:|
| corpus_fen_parse_explicit_standard | lichess300 | 1.0490 | 1.0015 | 0.9998 |
| corpus_san_parse | lichess300 | 0.9959 | 0.9974 | 1.0016 |
| corpus_san_render | lichess300 | 1.0013 | 1.0043 | 0.9943 |
| replay_checked_hashless | lichess300 | 1.0027 | 0.9993 | 0.9987 |
| replay_checked_native | lichess300 | 1.0016 | 1.0004 | 0.9987 |
| replay_trusted_native | lichess300 | 1.0021 | 0.9980 | 1.0039 |

Matched per-ply state obligations (same CPU, actual timed ns/ply):
| operation | library | ns/ply |
|---|---|---:|
| replay_polyglot_and_checkers_each_ply | giga_full | 15.7376 |
| replay_polyglot_and_checkers_each_ply | shakmaty_full | 40.5405 |
| replay_polyglot_each_ply | giga_hashed | 11.2685 |
| replay_polyglot_each_ply | shakmaty_hash | 36.2964 |

### selected-current-shakmaty031-ubuntu-latest-native

SHA-256 `b107fb321f067e23687fbedca7562d46c2177434f023363753bed37ac1e8c6b7`.

Model name:                              AMD EPYC 7763 64-Core Processor. Own-baseline 61/97 nominal wins and median 1.0014×; fastest-peer leads 92/95.

All nominal fastest-peer losses:
| operation | case | peer | ratio |
|---|---|---|---:|
| replay_checked_native | lichess300 | cozy | 0.9770 |
| replay_trusted_native | lichess300 | shakmaty | 0.5532 |
| snapshot_batch | mixed4096 | ferrum | 0.8659 |

All nominal own-baseline losses >6% and target real operations:
| operation | case | ratio | A1/A2 | B1/B2 |
|---|---|---:|---:|---:|
| corpus_fen_parse_explicit_standard | lichess300 | 1.0793 | 1.0383 | 1.0046 |
| corpus_san_parse | lichess300 | 0.9856 | 1.0085 | 1.0042 |
| corpus_san_render | lichess300 | 1.0198 | 1.0076 | 1.0106 |
| replay_checked_hashless | lichess300 | 0.9737 | 0.9992 | 0.9994 |
| replay_checked_native | lichess300 | 1.0148 | 0.9974 | 1.0015 |
| replay_trusted_native | lichess300 | 1.0114 | 0.9947 | 1.0044 |

Matched per-ply state obligations (same CPU, actual timed ns/ply):
| operation | library | ns/ply |
|---|---|---:|
| replay_polyglot_and_checkers_each_ply | giga_full | 21.4291 |
| replay_polyglot_and_checkers_each_ply | shakmaty_full | 55.8089 |
| replay_polyglot_each_ply | giga_hashed | 16.8381 |
| replay_polyglot_each_ply | shakmaty_hash | 57.2936 |

### Nonpublishing deterministic package rehearsal

[52411272267](https://github.com/forceply/gigachess-rs/actions/runs/52411272267) archive `gigachess-0.6.0.crate` 1442262 bytes, 98 entries, SHA-256 `a29fe6a0cdad8884c7eb9f95d1fb793755bb2db3f657d7114eae8097614cc457`. VCS exact `df2c6e1a9728a4a3a15a3db5d21fbe865a00f4c8`, archive includes strict SAN module and shared FEN variant fixture. Same-source deterministic repack, docs, default and all-feature unit/integration tests, unpacked Rust1.88 and1.97.1 public strict SAN/FEN consumers passed. Serial normal dependency tree only arrayvec0.7.9; optional rayon parallel unchanged. Archive retains0.6.0 package version because release numbering not authorized; do NOT publish this rehearsal object.

### Selected real-driver workflow partial receipt: native-combined-consumer-070-ubuntu-24.04-arm-synthetic

Exact reported outputs match; summary SHA-256 `5a0fb043a8cb66c7ecb2957073c59c0bb5fa43515efb57c0c9c7ffee4394f194`. Stable control selection: both A/A and B/B within ±3%, >100μs measurements.

| case | stable rows | median | lowest | highest |
|---|---:|---:|---|---|
| classic-cbvault | 21 | 1.0034 | `/measurements/queries/opening_e4_prepared/first_after_preparation_ns` 0.9867× | `/measurements/queries/root/samples_ns` 1.0157× |
| classic-compare | 45 | 1.0039 | `/results/5/arms/2/samples_ns` 0.9845× | `/results/3/arms/2/p95_ns` 1.0164× |
| native-cbvault | 18 | 1.0008 | `/measurements/all_records_mainline_decode_ns` 0.9871× | `/measurements/queries/opening_e4_prepared/samples_ns` 1.0180× |
| native-compare | 40 | 1.0053 | `/results/5/arms/2/samples_ns` 0.9888× | `/results/0/arms/1/samples_ns` 1.0318× |

### Selected real-driver workflow partial receipt: native-combined-consumer-070-ubuntu-latest-synthetic

Exact reported outputs match; summary SHA-256 `1e958f79dd27d86b7cc8d1734c42b5ba4452d409c367275baf274cf60624eea4`. Stable control selection: both A/A and B/B within ±3%, >100μs measurements.

| case | stable rows | median | lowest | highest |
|---|---:|---:|---|---|
| classic-cbvault | 12 | 0.9997 | `/measurements/queries/opening_root/first_after_catalogue_ns` 0.9583× | `/measurements/queries/root/first_after_catalogue_ns` 1.0121× |
| classic-compare | 30 | 1.0048 | `/results/3/arms/2/median_ns` 0.9705× | `/results/0/arms/1/p95_ns` 1.0701× |
| native-cbvault | 14 | 0.9849 | `/measurements/queries/root/samples_ns` 0.9653× | `/measurements/queries/opening_e4/samples_ns` 1.0103× |
| native-compare | 17 | 0.9939 | `/results/1/arms/2/samples_ns` 0.9526× | `/results/3/arms/0/p95_ns` 1.0210× |

Current-peer matrix 178/190 nominal leads; own-baseline median1.0004–1.0014× and no >6% nominal losses in either current-peer configuration. Shakmaty0.31 raw native already-validated trusted replay still faster when not required to maintain same GigaChess cached work; matched Polyglot+checkers each ply Giga2.58–2.60× and hash-only3.22–3.40× on actual 18,954-ply corpus. Ferrum snapshot native object88B, Giga fixed96B. Do not change required public cache or Board96 contract merely to win an incomparable microbenchmark. Actual selected synthetic DB consumers near-neutral with no confirmed >6% stable loss. Real consumers, remaining platforms, 1M driver scope and release-version exact package remain open.
