# GigaChess Rust — developer workload comparison, measured magnitude, and explicit tradeoffs

**Candidate engineering evidence, not public release advertising:** exact source `bb1817a7f9c9c399746c98cd7e95e123987b037a`. Native source is unchanged during this presentation-only analysis. Current Shakmaty 0.31 on x64/ARM [52411440425](https://github.com/forceply/gigachess-rs/actions/runs/52411440425); separate pinned historical 0.30 portable, PEXT, Windows/macOS [52411272145](https://github.com/forceply/gigachess-rs/actions/runs/52411272145). Cozy0.3.4, chess3.2.0, UltraChess and Ferrum exact harness locks apply. The 300-game public Lichess subset has 18,954 positions/plies; independent synthetic seeded corpus 2,048. All exact normalized move sets validated.

Ratios >1 mean faster than measured peer; exactly matched operation/case/units only, peer cells absent remain N/A. Per-operation statistics use equally weighted distinct fixtures; category statistics first take the geometric mean of each operation across fixtures, then give each operation equal weight; no cross-platform average, no duplicated arms as separate samples, no universal aggregate. Real Lichess and synthetic seeded are separately labeled. Different native maintained cache contracts stay separate from fully matched per-ply obligations. Peer ratio distributions are descriptive; p10/p90 are interpolated percentiles of ratios within the named lane, not runtime latency confidence intervals. Full raw artifacts have original repeated timings and controls.

## native-selected-070-macos-15-native

Paired SHA-256 `8ce441c326c9cb9698fb753780c74eb22097236a702b5ccca95273124937d1ac`.

**Mac timing caveat:** virtual M1 showed broad unchanged-peer drift and one stable promotion-count residual; targeted repeat pending. Correctness green, speed still under review.

### Real Lichess operations: native workload throughput and peer magnitudes

| workload | Giga ns per input position/ply | Giga ops/s | strongest peer | ratio | Shakmaty | Cozy | chess | Ultra | Ferrum |
|---|---:|---:|---|---:|---:|---:|---:|---:|---:|
| corpus_count | 35.239 | 28,377,374 | ultra | 1.172 | 5.333 | 2.126 | 2.308 | 1.172 | 2.387 |
| corpus_fen_parse_explicit_standard | 220.146 | 4,542,445 | ultra | 1.334 | 1.376 | 1.570 | N/A | 1.334 | N/A |
| corpus_materialize | 126.804 | 7,886,161 | ultra | 1.247 | 1.461 | 1.421 | 1.992 | 1.247 | 1.382 |
| corpus_san_parse | 38.680 | 25,853,257 | shakmaty | 1.763 | 1.763 | N/A | N/A | N/A | N/A |
| corpus_san_render | 30.710 | 32,563,112 | shakmaty | 8.346 | 8.346 | N/A | N/A | N/A | N/A |
| corpus_uci_sorted | 967.838 | 1,033,231 | ferrum | 1.362 | 1.826 | 2.565 | 2.396 | 1.834 | 1.362 |
| polyglot_key | 0.809 | 1,235,537,404 | shakmaty | 33.061 | 33.061 | N/A | N/A | N/A | N/A |
| polyglot_recompute | 13.416 | 74,537,397 | shakmaty | 1.858 | 1.858 | N/A | N/A | N/A | N/A |
| repetition_key | 1.185 | 843,843,516 | shakmaty | 22.055 | 22.055 | N/A | N/A | N/A | N/A |
| replay_checked_native | 29.041 | 34,434,388 | cozy | 1.235 | 2.447 | 1.235 | 6.175 | 6.391 | 7.481 |
| replay_trusted_native | 15.014 | 66,606,248 | shakmaty | 0.534 | 0.534 | 1.608 | 1.911 | 1.562 | 1.706 |

Matched replay obligations (Giga and Shakmaty in explicit equal per-ply lane):
| workload | Giga ns/ply | Shakmaty ns/ply | speedup |
|---|---:|---:|---:|
| replay_polyglot_and_checkers_each_ply | 18.201 | 60.866 | 3.344 |
| replay_polyglot_each_ply | 13.210 | 51.423 | 3.893 |

### Category magnitude against strongest and named peers

| Category, corpus scope | peer | operations | geo mean | median | p10 | p90 | worst |
|---|---|---:|---:|---:|---:|---:|---:|
| Fixed-position FEN parse/write, fixed | strongest | 2 | 1.843 | 1.843 | 1.826 | 1.859 | 1.822 |
| Fixed-position FEN parse/write, fixed | shakmaty | 2 | 2.719 | 2.910 | 2.080 | 3.740 | 1.873 |
| Fixed-position FEN parse/write, fixed | cozy | 2 | 4.171 | 5.397 | 2.657 | 8.136 | 1.973 |
| Fixed-position FEN parse/write, fixed | chess | 2 | 8.149 | 15.167 | 4.933 | 25.401 | 2.375 |
| Fixed-position FEN parse/write, fixed | ultra | 2 | 1.926 | 1.927 | 1.876 | 1.978 | 1.863 |
| Fixed-position FEN parse/write, fixed | ferrum | 2 | 2.393 | 2.394 | 2.352 | 2.436 | 2.342 |
| Fixed-position SAN parse/write, fixed | strongest | 2 | 2.150 | 2.251 | 1.718 | 2.785 | 1.585 |
| Fixed-position SAN parse/write, fixed | shakmaty | 2 | 4.673 | 7.640 | 2.805 | 12.475 | 1.596 |
| Fixed-position SAN parse/write, fixed | ultra | 2 | 3.180 | 3.192 | 2.973 | 3.411 | 2.918 |
| Native move count/materialize, fixed | strongest | 3 | 1.451 | 1.522 | 1.297 | 1.599 | 1.240 |
| Native move count/materialize, fixed | shakmaty | 3 | 2.840 | 2.267 | 1.949 | 4.778 | 1.870 |
| Native move count/materialize, fixed | cozy | 3 | 1.648 | 1.618 | 1.616 | 1.695 | 1.615 |
| Native move count/materialize, fixed | chess | 2 | 2.437 | 2.438 | 2.373 | 2.503 | 2.356 |
| Native move count/materialize, fixed | ultra | 2 | 1.508 | 1.530 | 1.320 | 1.740 | 1.268 |
| Native move count/materialize, fixed | ferrum | 2 | 1.773 | 1.793 | 1.580 | 2.006 | 1.527 |
| Native search perft (bulk vs full distinct), fixed | strongest | 3 | 1.480 | 1.532 | 1.369 | 1.580 | 1.328 |
| Native search perft (bulk vs full distinct), fixed | shakmaty | 3 | 3.026 | 3.456 | 2.054 | 4.454 | 1.704 |
| Native search perft (bulk vs full distinct), fixed | cozy | 3 | 1.720 | 1.690 | 1.612 | 1.851 | 1.592 |
| Native search perft (bulk vs full distinct), fixed | chess | 2 | 2.162 | 2.162 | 2.151 | 2.172 | 2.148 |
| Native search perft (bulk vs full distinct), fixed | ultra | 2 | 1.426 | 1.430 | 1.348 | 1.512 | 1.328 |
| Native search perft (bulk vs full distinct), fixed | ferrum | 2 | 2.104 | 2.106 | 2.046 | 2.165 | 2.031 |
| Native apply/undo with maintained library-specific state, fixed | strongest | 2 | 1.226 | 1.230 | 1.154 | 1.305 | 1.135 |
| Native apply/undo with maintained library-specific state, fixed | shakmaty | 1 | 1.152 | 1.152 | 1.152 | 1.152 | 1.152 |
| Native apply/undo with maintained library-specific state, fixed | cozy | 1 | 1.279 | 1.279 | 1.279 | 1.279 | 1.279 |
| Native apply/undo with maintained library-specific state, fixed | chess | 1 | 1.238 | 1.238 | 1.238 | 1.238 | 1.238 |
| Native apply/undo with maintained library-specific state, fixed | ultra | 2 | 2.838 | 3.704 | 1.800 | 5.607 | 1.324 |
| Native apply/undo with maintained library-specific state, fixed | ferrum | 1 | 1.420 | 1.420 | 1.420 | 1.420 | 1.420 |
| Construction and owned snapshot, fixed | strongest | 3 | 1.232 | 1.251 | 1.019 | 1.494 | 0.961 |
| Construction and owned snapshot, fixed | shakmaty | 3 | 1.694 | 1.707 | 1.585 | 1.807 | 1.554 |
| Construction and owned snapshot, fixed | cozy | 3 | 5.160 | 1.511 | 1.268 | 60.544 | 1.208 |
| Construction and owned snapshot, fixed | chess | 3 | 6.590 | 1.600 | 1.204 | 129.816 | 1.105 |
| Construction and owned snapshot, fixed | ultra | 3 | 12.147 | 5.326 | 3.007 | 111.964 | 2.428 |
| Construction and owned snapshot, fixed | ferrum | 3 | 5.534 | 1.251 | 1.019 | 112.985 | 0.961 |
| Real-corpus board operations, lichess300 | strongest | 6 | 1.842 | 1.348 | 1.210 | 5.055 | 1.172 |
| Real-corpus board operations, lichess300 | shakmaty | 6 | 2.570 | 1.794 | 1.419 | 6.840 | 1.376 |
| Real-corpus board operations, lichess300 | cozy | 4 | 1.868 | 1.848 | 1.466 | 2.433 | 1.421 |
| Real-corpus board operations, lichess300 | chess | 3 | 2.225 | 2.308 | 2.055 | 2.379 | 1.992 |
| Real-corpus board operations, lichess300 | ultra | 4 | 1.375 | 1.291 | 1.195 | 1.684 | 1.172 |
| Real-corpus board operations, lichess300 | ferrum | 3 | 1.650 | 1.382 | 1.366 | 2.186 | 1.362 |
| Real-corpus board operations, seeded | strongest | 6 | 2.036 | 1.404 | 1.181 | 9.091 | 1.102 |
| Real-corpus board operations, seeded | shakmaty | 6 | 3.039 | 1.839 | 1.269 | 12.721 | 1.129 |
| Real-corpus board operations, seeded | cozy | 4 | 1.878 | 1.939 | 1.409 | 2.484 | 1.297 |
| Real-corpus board operations, seeded | chess | 3 | 2.646 | 2.568 | 2.487 | 2.855 | 2.466 |
| Real-corpus board operations, seeded | ultra | 4 | 1.426 | 1.415 | 1.149 | 1.800 | 1.102 |
| Real-corpus board operations, seeded | ferrum | 3 | 1.865 | 1.399 | 1.349 | 3.054 | 1.337 |
| Native checked replay (library-specific state), lichess300 | strongest | 1 | 1.235 | 1.235 | 1.235 | 1.235 | 1.235 |
| Native checked replay (library-specific state), lichess300 | shakmaty | 1 | 2.447 | 2.447 | 2.447 | 2.447 | 2.447 |
| Native checked replay (library-specific state), lichess300 | cozy | 1 | 1.235 | 1.235 | 1.235 | 1.235 | 1.235 |
| Native checked replay (library-specific state), lichess300 | chess | 1 | 6.175 | 6.175 | 6.175 | 6.175 | 6.175 |
| Native checked replay (library-specific state), lichess300 | ultra | 1 | 6.391 | 6.391 | 6.391 | 6.391 | 6.391 |
| Native checked replay (library-specific state), lichess300 | ferrum | 1 | 7.481 | 7.481 | 7.481 | 7.481 | 7.481 |
| Native checked replay (library-specific state), seeded | strongest | 1 | 1.397 | 1.397 | 1.397 | 1.397 | 1.397 |
| Native checked replay (library-specific state), seeded | shakmaty | 1 | 2.923 | 2.923 | 2.923 | 2.923 | 2.923 |
| Native checked replay (library-specific state), seeded | cozy | 1 | 1.397 | 1.397 | 1.397 | 1.397 | 1.397 |
| Native checked replay (library-specific state), seeded | chess | 1 | 10.825 | 10.825 | 10.825 | 10.825 | 10.825 |
| Native checked replay (library-specific state), seeded | ultra | 1 | 10.619 | 10.619 | 10.619 | 10.619 | 10.619 |
| Native checked replay (library-specific state), seeded | ferrum | 1 | 11.088 | 11.088 | 11.088 | 11.088 | 11.088 |
| Native trusted replay (library-specific state), lichess300 | strongest | 1 | 0.534 | 0.534 | 0.534 | 0.534 | 0.534 |
| Native trusted replay (library-specific state), lichess300 | shakmaty | 1 | 0.534 | 0.534 | 0.534 | 0.534 | 0.534 |
| Native trusted replay (library-specific state), lichess300 | cozy | 1 | 1.608 | 1.608 | 1.608 | 1.608 | 1.608 |
| Native trusted replay (library-specific state), lichess300 | chess | 1 | 1.911 | 1.911 | 1.911 | 1.911 | 1.911 |
| Native trusted replay (library-specific state), lichess300 | ultra | 1 | 1.562 | 1.562 | 1.562 | 1.562 | 1.562 |
| Native trusted replay (library-specific state), lichess300 | ferrum | 1 | 1.706 | 1.706 | 1.706 | 1.706 | 1.706 |
| Native trusted replay (library-specific state), seeded | strongest | 1 | 0.896 | 0.896 | 0.896 | 0.896 | 0.896 |
| Native trusted replay (library-specific state), seeded | shakmaty | 1 | 0.896 | 0.896 | 0.896 | 0.896 | 0.896 |
| Native trusted replay (library-specific state), seeded | cozy | 1 | 2.159 | 2.159 | 2.159 | 2.159 | 2.159 |
| Native trusted replay (library-specific state), seeded | chess | 1 | 2.332 | 2.332 | 2.332 | 2.332 | 2.332 |
| Native trusted replay (library-specific state), seeded | ultra | 1 | 2.259 | 2.259 | 2.259 | 2.259 | 2.259 |
| Native trusted replay (library-specific state), seeded | ferrum | 1 | 2.467 | 2.467 | 2.467 | 2.467 | 2.467 |
| Cached key read or peer-equivalent query, lichess300 | strongest | 2 | 27.003 | 27.558 | 23.155 | 31.961 | 22.055 |
| Cached key read or peer-equivalent query, lichess300 | shakmaty | 2 | 27.003 | 27.558 | 23.155 | 31.961 | 22.055 |
| Cached key read or peer-equivalent query, seeded | strongest | 2 | 29.110 | 31.644 | 21.718 | 41.571 | 19.237 |
| Cached key read or peer-equivalent query, seeded | shakmaty | 2 | 29.110 | 31.644 | 21.718 | 41.571 | 19.237 |
| Fresh key recomputation, lichess300 | strongest | 1 | 1.858 | 1.858 | 1.858 | 1.858 | 1.858 |
| Fresh key recomputation, lichess300 | shakmaty | 1 | 1.858 | 1.858 | 1.858 | 1.858 | 1.858 |
| Fresh key recomputation, seeded | strongest | 1 | 1.366 | 1.366 | 1.366 | 1.366 | 1.366 |
| Fresh key recomputation, seeded | shakmaty | 1 | 1.366 | 1.366 | 1.366 | 1.366 | 1.366 |

## native-selected-070-ubuntu-latest-pext

Paired SHA-256 `d7522dc850feec73a2f3051f45afc4ca5eef19a235e823c238d108112a58d942`.

### Real Lichess operations: native workload throughput and peer magnitudes

| workload | Giga ns per input position/ply | Giga ops/s | strongest peer | ratio | Shakmaty | Cozy | chess | Ultra | Ferrum |
|---|---:|---:|---|---:|---:|---:|---:|---:|---:|
| corpus_count | 36.985 | 27,038,092 | ultra | 1.074 | 4.603 | 1.858 | 2.369 | 1.074 | 2.089 |
| corpus_fen_parse_explicit_standard | 251.057 | 3,983,154 | ultra | 1.091 | 1.210 | 1.400 | N/A | 1.091 | N/A |
| corpus_materialize | 117.473 | 8,512,617 | ultra | 1.134 | 1.604 | 1.470 | 1.960 | 1.134 | 1.308 |
| corpus_san_parse | 36.538 | 27,369,042 | shakmaty | 1.858 | 1.858 | N/A | N/A | N/A | N/A |
| corpus_san_render | 36.090 | 27,708,314 | shakmaty | 7.429 | 7.429 | N/A | N/A | N/A | N/A |
| corpus_uci_sorted | 878.041 | 1,138,898 | ferrum | 1.671 | 2.271 | 2.999 | 2.819 | 2.293 | 1.671 |
| polyglot_key | 0.916 | 1,091,936,106 | shakmaty | 16.831 | 16.831 | N/A | N/A | N/A | N/A |
| polyglot_recompute | 11.628 | 85,999,774 | shakmaty | 1.322 | 1.322 | N/A | N/A | N/A | N/A |
| repetition_key | 0.899 | 1,112,349,468 | shakmaty | 17.396 | 17.396 | N/A | N/A | N/A | N/A |
| replay_checked_native | 26.296 | 38,028,206 | cozy | 1.073 | 2.454 | 1.073 | 6.595 | 6.448 | 7.884 |
| replay_trusted_native | 8.205 | 121,877,631 | shakmaty | 1.112 | 1.112 | 2.536 | 4.178 | 2.273 | 5.435 |

Matched replay obligations (Giga and Shakmaty in explicit equal per-ply lane):
| workload | Giga ns/ply | Shakmaty ns/ply | speedup |
|---|---:|---:|---:|
| replay_polyglot_and_checkers_each_ply | 8.356 | 41.798 | 5.002 |
| replay_polyglot_each_ply | 6.780 | 37.851 | 5.583 |

### Category magnitude against strongest and named peers

| Category, corpus scope | peer | operations | geo mean | median | p10 | p90 | worst |
|---|---|---:|---:|---:|---:|---:|---:|
| Fixed-position FEN parse/write, fixed | strongest | 2 | 1.620 | 1.635 | 1.460 | 1.810 | 1.416 |
| Fixed-position FEN parse/write, fixed | shakmaty | 2 | 2.631 | 2.912 | 1.914 | 3.909 | 1.665 |
| Fixed-position FEN parse/write, fixed | cozy | 2 | 4.158 | 5.735 | 2.576 | 8.894 | 1.786 |
| Fixed-position FEN parse/write, fixed | chess | 2 | 7.895 | 14.743 | 4.782 | 24.704 | 2.292 |
| Fixed-position FEN parse/write, fixed | ultra | 2 | 1.620 | 1.635 | 1.460 | 1.810 | 1.416 |
| Fixed-position FEN parse/write, fixed | ferrum | 2 | 1.782 | 1.789 | 1.662 | 1.916 | 1.630 |
| Fixed-position SAN parse/write, fixed | strongest | 2 | 2.089 | 2.095 | 1.975 | 2.215 | 1.945 |
| Fixed-position SAN parse/write, fixed | shakmaty | 2 | 5.024 | 6.566 | 3.183 | 9.949 | 2.338 |
| Fixed-position SAN parse/write, fixed | ultra | 2 | 2.699 | 2.845 | 2.125 | 3.564 | 1.945 |
| Native move count/materialize, fixed | strongest | 3 | 1.513 | 1.549 | 1.340 | 1.698 | 1.288 |
| Native move count/materialize, fixed | shakmaty | 3 | 2.885 | 2.350 | 2.097 | 4.486 | 2.034 |
| Native move count/materialize, fixed | cozy | 3 | 1.783 | 1.744 | 1.737 | 1.848 | 1.735 |
| Native move count/materialize, fixed | chess | 2 | 2.592 | 2.600 | 2.438 | 2.762 | 2.397 |
| Native move count/materialize, fixed | ultra | 2 | 1.506 | 1.525 | 1.335 | 1.714 | 1.288 |
| Native move count/materialize, fixed | ferrum | 2 | 1.793 | 1.807 | 1.631 | 1.982 | 1.588 |
| Native search perft (bulk vs full distinct), fixed | strongest | 3 | 1.572 | 1.524 | 1.508 | 1.661 | 1.504 |
| Native search perft (bulk vs full distinct), fixed | shakmaty | 3 | 3.169 | 3.587 | 2.252 | 4.417 | 1.918 |
| Native search perft (bulk vs full distinct), fixed | cozy | 3 | 1.820 | 1.787 | 1.713 | 1.950 | 1.695 |
| Native search perft (bulk vs full distinct), fixed | chess | 2 | 2.914 | 2.914 | 2.914 | 2.914 | 2.913 |
| Native search perft (bulk vs full distinct), fixed | ultra | 2 | 1.520 | 1.520 | 1.517 | 1.523 | 1.516 |
| Native search perft (bulk vs full distinct), fixed | ferrum | 2 | 2.299 | 2.299 | 2.262 | 2.337 | 2.252 |
| Native apply/undo with maintained library-specific state, fixed | strongest | 2 | 1.210 | 1.212 | 1.156 | 1.269 | 1.141 |
| Native apply/undo with maintained library-specific state, fixed | shakmaty | 1 | 1.985 | 1.985 | 1.985 | 1.985 | 1.985 |
| Native apply/undo with maintained library-specific state, fixed | cozy | 1 | 1.283 | 1.283 | 1.283 | 1.283 | 1.283 |
| Native apply/undo with maintained library-specific state, fixed | chess | 1 | 1.501 | 1.501 | 1.501 | 1.501 | 1.501 |
| Native apply/undo with maintained library-specific state, fixed | ultra | 2 | 2.117 | 2.534 | 1.420 | 3.647 | 1.141 |
| Native apply/undo with maintained library-specific state, fixed | ferrum | 1 | 1.698 | 1.698 | 1.698 | 1.698 | 1.698 |
| Construction and owned snapshot, fixed | strongest | 3 | 1.209 | 1.201 | 1.184 | 1.238 | 1.180 |
| Construction and owned snapshot, fixed | shakmaty | 3 | 1.586 | 1.769 | 1.314 | 1.857 | 1.201 |
| Construction and owned snapshot, fixed | cozy | 3 | 5.534 | 1.381 | 1.275 | 78.911 | 1.249 |
| Construction and owned snapshot, fixed | chess | 3 | 6.943 | 1.264 | 1.253 | 169.766 | 1.250 |
| Construction and owned snapshot, fixed | ultra | 3 | 15.730 | 7.165 | 4.443 | 116.911 | 3.763 |
| Construction and owned snapshot, fixed | ferrum | 3 | 6.476 | 1.331 | 1.265 | 130.963 | 1.249 |
| Real-corpus board operations, lichess300 | strongest | 6 | 1.769 | 1.402 | 1.083 | 4.643 | 1.074 |
| Real-corpus board operations, lichess300 | shakmaty | 6 | 2.558 | 2.065 | 1.407 | 6.016 | 1.210 |
| Real-corpus board operations, lichess300 | cozy | 4 | 1.840 | 1.664 | 1.421 | 2.657 | 1.400 |
| Real-corpus board operations, lichess300 | chess | 3 | 2.357 | 2.369 | 2.042 | 2.729 | 1.960 |
| Real-corpus board operations, lichess300 | ultra | 4 | 1.321 | 1.112 | 1.079 | 1.946 | 1.074 |
| Real-corpus board operations, lichess300 | ferrum | 3 | 1.659 | 1.671 | 1.381 | 2.005 | 1.308 |
| Real-corpus board operations, seeded | strongest | 6 | 2.174 | 1.831 | 1.274 | 6.096 | 1.070 |
| Real-corpus board operations, seeded | shakmaty | 6 | 3.053 | 2.504 | 1.571 | 7.809 | 1.238 |
| Real-corpus board operations, seeded | cozy | 4 | 2.097 | 2.126 | 1.558 | 2.861 | 1.392 |
| Real-corpus board operations, seeded | chess | 3 | 3.469 | 3.055 | 2.948 | 4.353 | 2.922 |
| Real-corpus board operations, seeded | ultra | 4 | 1.648 | 1.713 | 1.192 | 2.260 | 1.070 |
| Real-corpus board operations, seeded | ferrum | 3 | 1.968 | 1.907 | 1.788 | 2.200 | 1.759 |
| Native checked replay (library-specific state), lichess300 | strongest | 1 | 1.073 | 1.073 | 1.073 | 1.073 | 1.073 |
| Native checked replay (library-specific state), lichess300 | shakmaty | 1 | 2.454 | 2.454 | 2.454 | 2.454 | 2.454 |
| Native checked replay (library-specific state), lichess300 | cozy | 1 | 1.073 | 1.073 | 1.073 | 1.073 | 1.073 |
| Native checked replay (library-specific state), lichess300 | chess | 1 | 6.595 | 6.595 | 6.595 | 6.595 | 6.595 |
| Native checked replay (library-specific state), lichess300 | ultra | 1 | 6.448 | 6.448 | 6.448 | 6.448 | 6.448 |
| Native checked replay (library-specific state), lichess300 | ferrum | 1 | 7.884 | 7.884 | 7.884 | 7.884 | 7.884 |
| Native checked replay (library-specific state), seeded | strongest | 1 | 1.093 | 1.093 | 1.093 | 1.093 | 1.093 |
| Native checked replay (library-specific state), seeded | shakmaty | 1 | 3.188 | 3.188 | 3.188 | 3.188 | 3.188 |
| Native checked replay (library-specific state), seeded | cozy | 1 | 1.093 | 1.093 | 1.093 | 1.093 | 1.093 |
| Native checked replay (library-specific state), seeded | chess | 1 | 8.082 | 8.082 | 8.082 | 8.082 | 8.082 |
| Native checked replay (library-specific state), seeded | ultra | 1 | 5.536 | 5.536 | 5.536 | 5.536 | 5.536 |
| Native checked replay (library-specific state), seeded | ferrum | 1 | 8.135 | 8.135 | 8.135 | 8.135 | 8.135 |
| Native trusted replay (library-specific state), lichess300 | strongest | 1 | 1.112 | 1.112 | 1.112 | 1.112 | 1.112 |
| Native trusted replay (library-specific state), lichess300 | shakmaty | 1 | 1.112 | 1.112 | 1.112 | 1.112 | 1.112 |
| Native trusted replay (library-specific state), lichess300 | cozy | 1 | 2.536 | 2.536 | 2.536 | 2.536 | 2.536 |
| Native trusted replay (library-specific state), lichess300 | chess | 1 | 4.178 | 4.178 | 4.178 | 4.178 | 4.178 |
| Native trusted replay (library-specific state), lichess300 | ultra | 1 | 2.273 | 2.273 | 2.273 | 2.273 | 2.273 |
| Native trusted replay (library-specific state), lichess300 | ferrum | 1 | 5.435 | 5.435 | 5.435 | 5.435 | 5.435 |
| Native trusted replay (library-specific state), seeded | strongest | 1 | 1.168 | 1.168 | 1.168 | 1.168 | 1.168 |
| Native trusted replay (library-specific state), seeded | shakmaty | 1 | 1.168 | 1.168 | 1.168 | 1.168 | 1.168 |
| Native trusted replay (library-specific state), seeded | cozy | 1 | 1.725 | 1.725 | 1.725 | 1.725 | 1.725 |
| Native trusted replay (library-specific state), seeded | chess | 1 | 4.118 | 4.118 | 4.118 | 4.118 | 4.118 |
| Native trusted replay (library-specific state), seeded | ultra | 1 | 2.277 | 2.277 | 2.277 | 2.277 | 2.277 |
| Native trusted replay (library-specific state), seeded | ferrum | 1 | 5.600 | 5.600 | 5.600 | 5.600 | 5.600 |
| Cached key read or peer-equivalent query, lichess300 | strongest | 2 | 17.111 | 17.114 | 16.887 | 17.340 | 16.831 |
| Cached key read or peer-equivalent query, lichess300 | shakmaty | 2 | 17.111 | 17.114 | 16.887 | 17.340 | 16.831 |
| Cached key read or peer-equivalent query, seeded | strongest | 2 | 22.300 | 22.439 | 20.442 | 24.437 | 19.942 |
| Cached key read or peer-equivalent query, seeded | shakmaty | 2 | 22.300 | 22.439 | 20.442 | 24.437 | 19.942 |
| Fresh key recomputation, lichess300 | strongest | 1 | 1.322 | 1.322 | 1.322 | 1.322 | 1.322 |
| Fresh key recomputation, lichess300 | shakmaty | 1 | 1.322 | 1.322 | 1.322 | 1.322 | 1.322 |
| Fresh key recomputation, seeded | strongest | 1 | 1.199 | 1.199 | 1.199 | 1.199 | 1.199 |
| Fresh key recomputation, seeded | shakmaty | 1 | 1.199 | 1.199 | 1.199 | 1.199 | 1.199 |

## native-selected-070-ubuntu-latest-portable

Paired SHA-256 `428404a7b88903cb24856da71252ee8188469560cbffa31478e98d5e0c7bb7ee`.

### Real Lichess operations: native workload throughput and peer magnitudes

| workload | Giga ns per input position/ply | Giga ops/s | strongest peer | ratio | Shakmaty | Cozy | chess | Ultra | Ferrum |
|---|---:|---:|---|---:|---:|---:|---:|---:|---:|
| corpus_count | 57.065 | 17,523,842 | ultra | 1.196 | 3.678 | 2.033 | 2.126 | 1.196 | 2.512 |
| corpus_fen_parse_explicit_standard | 287.977 | 3,472,505 | ultra | 1.198 | 1.393 | 1.573 | N/A | 1.198 | N/A |
| corpus_materialize | 157.081 | 6,366,130 | ultra | 1.081 | 1.417 | 1.431 | 1.824 | 1.081 | 1.240 |
| corpus_san_parse | 48.274 | 20,715,049 | shakmaty | 1.636 | 1.636 | N/A | N/A | N/A | N/A |
| corpus_san_render | 45.242 | 22,103,287 | shakmaty | 6.937 | 6.937 | N/A | N/A | N/A | N/A |
| corpus_uci_sorted | 1146.715 | 872,056 | ferrum | 1.694 | 2.073 | 3.018 | 2.951 | 2.369 | 1.694 |
| polyglot_key | 1.033 | 967,642,013 | shakmaty | 22.827 | 22.827 | N/A | N/A | N/A | N/A |
| polyglot_recompute | 18.327 | 54,564,213 | shakmaty | 1.294 | 1.294 | N/A | N/A | N/A | N/A |
| repetition_key | 1.386 | 721,561,258 | shakmaty | 17.264 | 17.264 | N/A | N/A | N/A | N/A |
| replay_checked_native | 37.529 | 26,646,063 | cozy | 1.003 | 1.847 | 1.003 | 5.808 | 5.734 | 6.522 |
| replay_trusted_native | 23.092 | 43,305,827 | shakmaty | 0.564 | 0.564 | 1.224 | 1.601 | 1.207 | 1.478 |

Matched replay obligations (Giga and Shakmaty in explicit equal per-ply lane):
| workload | Giga ns/ply | Shakmaty ns/ply | speedup |
|---|---:|---:|---:|
| replay_polyglot_and_checkers_each_ply | 23.263 | 53.154 | 2.285 |
| replay_polyglot_each_ply | 18.666 | 49.191 | 2.635 |

### Category magnitude against strongest and named peers

| Category, corpus scope | peer | operations | geo mean | median | p10 | p90 | worst |
|---|---|---:|---:|---:|---:|---:|---:|
| Fixed-position FEN parse/write, fixed | strongest | 2 | 1.622 | 1.622 | 1.621 | 1.624 | 1.621 |
| Fixed-position FEN parse/write, fixed | shakmaty | 2 | 2.563 | 2.593 | 2.280 | 2.905 | 2.202 |
| Fixed-position FEN parse/write, fixed | cozy | 2 | 4.663 | 6.114 | 2.951 | 9.277 | 2.160 |
| Fixed-position FEN parse/write, fixed | chess | 2 | 9.032 | 14.847 | 5.420 | 24.274 | 3.063 |
| Fixed-position FEN parse/write, fixed | ultra | 2 | 1.622 | 1.622 | 1.621 | 1.624 | 1.621 |
| Fixed-position FEN parse/write, fixed | ferrum | 2 | 1.877 | 1.877 | 1.861 | 1.894 | 1.857 |
| Fixed-position SAN parse/write, fixed | strongest | 2 | 2.066 | 2.068 | 1.995 | 2.142 | 1.976 |
| Fixed-position SAN parse/write, fixed | shakmaty | 2 | 4.637 | 6.319 | 2.885 | 9.753 | 2.026 |
| Fixed-position SAN parse/write, fixed | ultra | 2 | 3.004 | 3.169 | 2.362 | 3.976 | 2.160 |
| Native move count/materialize, fixed | strongest | 3 | 1.290 | 1.378 | 1.166 | 1.395 | 1.113 |
| Native move count/materialize, fixed | shakmaty | 3 | 2.104 | 1.754 | 1.621 | 3.025 | 1.588 |
| Native move count/materialize, fixed | cozy | 3 | 1.585 | 1.572 | 1.487 | 1.696 | 1.466 |
| Native move count/materialize, fixed | chess | 2 | 2.132 | 2.133 | 2.088 | 2.178 | 2.076 |
| Native move count/materialize, fixed | ultra | 2 | 1.325 | 1.343 | 1.167 | 1.519 | 1.123 |
| Native move count/materialize, fixed | ferrum | 2 | 1.430 | 1.434 | 1.356 | 1.511 | 1.337 |
| Native search perft (bulk vs full distinct), fixed | strongest | 3 | 1.528 | 1.532 | 1.443 | 1.619 | 1.420 |
| Native search perft (bulk vs full distinct), fixed | shakmaty | 3 | 2.380 | 2.435 | 1.806 | 3.176 | 1.648 |
| Native search perft (bulk vs full distinct), fixed | cozy | 3 | 1.786 | 1.841 | 1.681 | 1.878 | 1.640 |
| Native search perft (bulk vs full distinct), fixed | chess | 2 | 2.280 | 2.280 | 2.279 | 2.282 | 2.278 |
| Native search perft (bulk vs full distinct), fixed | ultra | 2 | 1.482 | 1.484 | 1.434 | 1.533 | 1.421 |
| Native search perft (bulk vs full distinct), fixed | ferrum | 2 | 2.040 | 2.042 | 1.987 | 2.096 | 1.973 |
| Native apply/undo with maintained library-specific state, fixed | strongest | 2 | 1.332 | 1.332 | 1.318 | 1.346 | 1.315 |
| Native apply/undo with maintained library-specific state, fixed | shakmaty | 1 | 2.118 | 2.118 | 2.118 | 2.118 | 2.118 |
| Native apply/undo with maintained library-specific state, fixed | cozy | 1 | 1.487 | 1.487 | 1.487 | 1.487 | 1.487 |
| Native apply/undo with maintained library-specific state, fixed | chess | 1 | 1.392 | 1.392 | 1.392 | 1.392 | 1.392 |
| Native apply/undo with maintained library-specific state, fixed | ultra | 2 | 2.317 | 2.699 | 1.591 | 3.806 | 1.315 |
| Native apply/undo with maintained library-specific state, fixed | ferrum | 1 | 1.414 | 1.414 | 1.414 | 1.414 | 1.414 |
| Construction and owned snapshot, fixed | strongest | 3 | 1.094 | 1.019 | 0.974 | 1.271 | 0.963 |
| Construction and owned snapshot, fixed | shakmaty | 3 | 1.686 | 1.655 | 1.398 | 2.067 | 1.334 |
| Construction and owned snapshot, fixed | cozy | 3 | 4.739 | 1.442 | 1.195 | 52.363 | 1.133 |
| Construction and owned snapshot, fixed | chess | 3 | 5.878 | 1.083 | 1.032 | 147.373 | 1.019 |
| Construction and owned snapshot, fixed | ultra | 3 | 12.014 | 6.131 | 3.413 | 83.980 | 2.734 |
| Construction and owned snapshot, fixed | ferrum | 3 | 4.950 | 1.070 | 0.984 | 94.406 | 0.963 |
| Real-corpus board operations, lichess300 | strongest | 6 | 1.761 | 1.417 | 1.139 | 4.315 | 1.081 |
| Real-corpus board operations, lichess300 | shakmaty | 6 | 2.356 | 1.855 | 1.405 | 5.308 | 1.393 |
| Real-corpus board operations, lichess300 | cozy | 4 | 1.928 | 1.803 | 1.474 | 2.722 | 1.431 |
| Real-corpus board operations, lichess300 | chess | 3 | 2.253 | 2.126 | 1.884 | 2.786 | 1.824 |
| Real-corpus board operations, lichess300 | ultra | 4 | 1.384 | 1.197 | 1.116 | 2.018 | 1.081 |
| Real-corpus board operations, lichess300 | ferrum | 3 | 1.741 | 1.694 | 1.331 | 2.349 | 1.240 |
| Real-corpus board operations, seeded | strongest | 6 | 2.065 | 1.611 | 1.179 | 7.132 | 1.138 |
| Real-corpus board operations, seeded | shakmaty | 6 | 2.771 | 1.863 | 1.479 | 8.703 | 1.429 |
| Real-corpus board operations, seeded | cozy | 4 | 2.026 | 1.914 | 1.549 | 2.839 | 1.542 |
| Real-corpus board operations, seeded | chess | 3 | 2.519 | 2.603 | 2.154 | 2.927 | 2.042 |
| Real-corpus board operations, seeded | ultra | 4 | 1.524 | 1.424 | 1.162 | 2.160 | 1.138 |
| Real-corpus board operations, seeded | ferrum | 3 | 1.895 | 1.716 | 1.361 | 2.836 | 1.272 |
| Native checked replay (library-specific state), lichess300 | strongest | 1 | 1.003 | 1.003 | 1.003 | 1.003 | 1.003 |
| Native checked replay (library-specific state), lichess300 | shakmaty | 1 | 1.847 | 1.847 | 1.847 | 1.847 | 1.847 |
| Native checked replay (library-specific state), lichess300 | cozy | 1 | 1.003 | 1.003 | 1.003 | 1.003 | 1.003 |
| Native checked replay (library-specific state), lichess300 | chess | 1 | 5.808 | 5.808 | 5.808 | 5.808 | 5.808 |
| Native checked replay (library-specific state), lichess300 | ultra | 1 | 5.734 | 5.734 | 5.734 | 5.734 | 5.734 |
| Native checked replay (library-specific state), lichess300 | ferrum | 1 | 6.522 | 6.522 | 6.522 | 6.522 | 6.522 |
| Native checked replay (library-specific state), seeded | strongest | 1 | 1.065 | 1.065 | 1.065 | 1.065 | 1.065 |
| Native checked replay (library-specific state), seeded | shakmaty | 1 | 2.390 | 2.390 | 2.390 | 2.390 | 2.390 |
| Native checked replay (library-specific state), seeded | cozy | 1 | 1.065 | 1.065 | 1.065 | 1.065 | 1.065 |
| Native checked replay (library-specific state), seeded | chess | 1 | 9.614 | 9.614 | 9.614 | 9.614 | 9.614 |
| Native checked replay (library-specific state), seeded | ultra | 1 | 9.400 | 9.400 | 9.400 | 9.400 | 9.400 |
| Native checked replay (library-specific state), seeded | ferrum | 1 | 10.659 | 10.659 | 10.659 | 10.659 | 10.659 |
| Native trusted replay (library-specific state), lichess300 | strongest | 1 | 0.564 | 0.564 | 0.564 | 0.564 | 0.564 |
| Native trusted replay (library-specific state), lichess300 | shakmaty | 1 | 0.564 | 0.564 | 0.564 | 0.564 | 0.564 |
| Native trusted replay (library-specific state), lichess300 | cozy | 1 | 1.224 | 1.224 | 1.224 | 1.224 | 1.224 |
| Native trusted replay (library-specific state), lichess300 | chess | 1 | 1.601 | 1.601 | 1.601 | 1.601 | 1.601 |
| Native trusted replay (library-specific state), lichess300 | ultra | 1 | 1.207 | 1.207 | 1.207 | 1.207 | 1.207 |
| Native trusted replay (library-specific state), lichess300 | ferrum | 1 | 1.478 | 1.478 | 1.478 | 1.478 | 1.478 |
| Native trusted replay (library-specific state), seeded | strongest | 1 | 0.960 | 0.960 | 0.960 | 0.960 | 0.960 |
| Native trusted replay (library-specific state), seeded | shakmaty | 1 | 0.960 | 0.960 | 0.960 | 0.960 | 0.960 |
| Native trusted replay (library-specific state), seeded | cozy | 1 | 1.657 | 1.657 | 1.657 | 1.657 | 1.657 |
| Native trusted replay (library-specific state), seeded | chess | 1 | 2.997 | 2.997 | 2.997 | 2.997 | 2.997 |
| Native trusted replay (library-specific state), seeded | ultra | 1 | 2.297 | 2.297 | 2.297 | 2.297 | 2.297 |
| Native trusted replay (library-specific state), seeded | ferrum | 1 | 2.854 | 2.854 | 2.854 | 2.854 | 2.854 |
| Cached key read or peer-equivalent query, lichess300 | strongest | 2 | 19.851 | 20.045 | 17.820 | 22.270 | 17.264 |
| Cached key read or peer-equivalent query, lichess300 | shakmaty | 2 | 19.851 | 20.045 | 17.820 | 22.270 | 17.264 |
| Cached key read or peer-equivalent query, seeded | strongest | 2 | 27.239 | 27.821 | 23.292 | 32.351 | 22.160 |
| Cached key read or peer-equivalent query, seeded | shakmaty | 2 | 27.239 | 27.821 | 23.292 | 32.351 | 22.160 |
| Fresh key recomputation, lichess300 | strongest | 1 | 1.294 | 1.294 | 1.294 | 1.294 | 1.294 |
| Fresh key recomputation, lichess300 | shakmaty | 1 | 1.294 | 1.294 | 1.294 | 1.294 | 1.294 |
| Fresh key recomputation, seeded | strongest | 1 | 1.150 | 1.150 | 1.150 | 1.150 | 1.150 |
| Fresh key recomputation, seeded | shakmaty | 1 | 1.150 | 1.150 | 1.150 | 1.150 | 1.150 |

## native-selected-070-windows-latest-native

Paired SHA-256 `d5a62d20e3b2941cf9b906d10e859116220a8935ac706a916282a17a54634e31`.

### Real Lichess operations: native workload throughput and peer magnitudes

| workload | Giga ns per input position/ply | Giga ops/s | strongest peer | ratio | Shakmaty | Cozy | chess | Ultra | Ferrum |
|---|---:|---:|---|---:|---:|---:|---:|---:|---:|
| corpus_count | 46.949 | 21,299,900 | ultra | 1.183 | 4.603 | 1.910 | 2.263 | 1.183 | 2.208 |
| corpus_fen_parse_explicit_standard | 311.663 | 3,208,594 | shakmaty | 1.153 | 1.153 | 1.411 | N/A | 1.264 | N/A |
| corpus_materialize | 156.107 | 6,405,867 | ultra | 1.167 | 1.497 | 1.238 | 1.859 | 1.167 | 1.338 |
| corpus_san_parse | 46.877 | 21,332,579 | shakmaty | 1.743 | 1.743 | N/A | N/A | N/A | N/A |
| corpus_san_render | 44.802 | 22,320,308 | shakmaty | 7.248 | 7.248 | N/A | N/A | N/A | N/A |
| corpus_uci_sorted | 1716.796 | 582,480 | ferrum | 1.427 | 1.803 | 2.237 | 2.197 | 1.839 | 1.427 |
| polyglot_key | 1.246 | 802,596,102 | shakmaty | 20.627 | 20.627 | N/A | N/A | N/A | N/A |
| polyglot_recompute | 18.640 | 53,647,193 | shakmaty | 1.363 | 1.363 | N/A | N/A | N/A | N/A |
| repetition_key | 1.617 | 618,566,825 | shakmaty | 15.987 | 15.987 | N/A | N/A | N/A | N/A |
| replay_checked_native | 36.869 | 27,123,116 | cozy | 0.979 | 1.970 | 0.979 | 5.846 | 6.275 | 7.131 |
| replay_trusted_native | 21.767 | 45,942,069 | shakmaty | 0.594 | 0.594 | 1.265 | 1.728 | 1.384 | 1.906 |

Matched replay obligations (Giga and Shakmaty in explicit equal per-ply lane):
| workload | Giga ns/ply | Shakmaty ns/ply | speedup |
|---|---:|---:|---:|
| replay_polyglot_and_checkers_each_ply | 21.790 | 55.331 | 2.539 |
| replay_polyglot_each_ply | 17.178 | 50.431 | 2.936 |

### Category magnitude against strongest and named peers

| Category, corpus scope | peer | operations | geo mean | median | p10 | p90 | worst |
|---|---|---:|---:|---:|---:|---:|---:|
| Fixed-position FEN parse/write, fixed | strongest | 2 | 1.567 | 1.567 | 1.558 | 1.576 | 1.556 |
| Fixed-position FEN parse/write, fixed | shakmaty | 2 | 2.760 | 3.197 | 1.907 | 4.488 | 1.584 |
| Fixed-position FEN parse/write, fixed | cozy | 2 | 3.856 | 5.149 | 2.419 | 7.879 | 1.736 |
| Fixed-position FEN parse/write, fixed | chess | 2 | 9.402 | 17.554 | 5.695 | 29.413 | 2.730 |
| Fixed-position FEN parse/write, fixed | ultra | 2 | 1.602 | 1.602 | 1.565 | 1.640 | 1.556 |
| Fixed-position FEN parse/write, fixed | ferrum | 2 | 1.913 | 1.913 | 1.911 | 1.915 | 1.911 |
| Fixed-position SAN parse/write, fixed | strongest | 2 | 2.849 | 3.013 | 2.230 | 3.796 | 2.034 |
| Fixed-position SAN parse/write, fixed | shakmaty | 2 | 4.839 | 6.773 | 2.982 | 10.564 | 2.034 |
| Fixed-position SAN parse/write, fixed | ultra | 2 | 4.766 | 4.841 | 4.161 | 5.521 | 3.991 |
| Native move count/materialize, fixed | strongest | 3 | 1.428 | 1.437 | 1.321 | 1.542 | 1.292 |
| Native move count/materialize, fixed | shakmaty | 3 | 2.629 | 2.081 | 1.792 | 4.478 | 1.719 |
| Native move count/materialize, fixed | cozy | 3 | 1.547 | 1.437 | 1.425 | 1.736 | 1.423 |
| Native move count/materialize, fixed | chess | 2 | 2.458 | 2.458 | 2.422 | 2.495 | 2.412 |
| Native move count/materialize, fixed | ultra | 2 | 1.510 | 1.524 | 1.357 | 1.691 | 1.316 |
| Native move count/materialize, fixed | ferrum | 2 | 1.890 | 1.910 | 1.691 | 2.128 | 1.637 |
| Native search perft (bulk vs full distinct), fixed | strongest | 3 | 1.584 | 1.579 | 1.556 | 1.614 | 1.551 |
| Native search perft (bulk vs full distinct), fixed | shakmaty | 3 | 2.836 | 3.020 | 1.956 | 4.181 | 1.690 |
| Native search perft (bulk vs full distinct), fixed | cozy | 3 | 1.732 | 1.772 | 1.652 | 1.801 | 1.622 |
| Native search perft (bulk vs full distinct), fixed | chess | 2 | 2.475 | 2.476 | 2.400 | 2.553 | 2.381 |
| Native search perft (bulk vs full distinct), fixed | ultra | 2 | 1.602 | 1.602 | 1.597 | 1.608 | 1.595 |
| Native search perft (bulk vs full distinct), fixed | ferrum | 2 | 2.273 | 2.274 | 2.252 | 2.295 | 2.247 |
| Native apply/undo with maintained library-specific state, fixed | strongest | 2 | 1.311 | 1.311 | 1.303 | 1.318 | 1.301 |
| Native apply/undo with maintained library-specific state, fixed | shakmaty | 1 | 2.153 | 2.153 | 2.153 | 2.153 | 2.153 |
| Native apply/undo with maintained library-specific state, fixed | cozy | 1 | 1.301 | 1.301 | 1.301 | 1.301 | 1.301 |
| Native apply/undo with maintained library-specific state, fixed | chess | 1 | 1.381 | 1.381 | 1.381 | 1.381 | 1.381 |
| Native apply/undo with maintained library-specific state, fixed | ultra | 2 | 3.525 | 5.367 | 2.129 | 8.604 | 1.320 |
| Native apply/undo with maintained library-specific state, fixed | ferrum | 1 | 1.559 | 1.559 | 1.559 | 1.559 | 1.559 |
| Construction and owned snapshot, fixed | strongest | 3 | 1.123 | 1.168 | 1.013 | 1.229 | 0.974 |
| Construction and owned snapshot, fixed | shakmaty | 3 | 1.766 | 1.904 | 1.376 | 2.241 | 1.244 |
| Construction and owned snapshot, fixed | cozy | 3 | 4.541 | 1.215 | 1.028 | 63.073 | 0.981 |
| Construction and owned snapshot, fixed | chess | 3 | 6.829 | 1.407 | 1.066 | 184.878 | 0.981 |
| Construction and owned snapshot, fixed | ultra | 3 | 14.360 | 5.226 | 3.966 | 125.214 | 3.651 |
| Construction and owned snapshot, fixed | ferrum | 3 | 6.146 | 1.320 | 1.054 | 142.790 | 0.987 |
| Real-corpus board operations, lichess300 | strongest | 6 | 1.749 | 1.305 | 1.160 | 4.495 | 1.153 |
| Real-corpus board operations, lichess300 | shakmaty | 6 | 2.378 | 1.773 | 1.325 | 5.925 | 1.153 |
| Real-corpus board operations, lichess300 | cozy | 4 | 1.653 | 1.660 | 1.290 | 2.139 | 1.238 |
| Real-corpus board operations, lichess300 | chess | 3 | 2.098 | 2.197 | 1.927 | 2.249 | 1.859 |
| Real-corpus board operations, lichess300 | ultra | 4 | 1.338 | 1.223 | 1.172 | 1.666 | 1.167 |
| Real-corpus board operations, lichess300 | ferrum | 3 | 1.615 | 1.427 | 1.356 | 2.052 | 1.338 |
| Real-corpus board operations, seeded | strongest | 6 | 2.122 | 1.535 | 1.239 | 7.707 | 1.203 |
| Real-corpus board operations, seeded | shakmaty | 6 | 2.902 | 1.715 | 1.420 | 10.576 | 1.203 |
| Real-corpus board operations, seeded | cozy | 4 | 1.702 | 1.701 | 1.377 | 2.128 | 1.352 |
| Real-corpus board operations, seeded | chess | 3 | 2.425 | 2.206 | 1.990 | 3.113 | 1.936 |
| Real-corpus board operations, seeded | ultra | 4 | 1.501 | 1.460 | 1.279 | 1.816 | 1.276 |
| Real-corpus board operations, seeded | ferrum | 3 | 1.832 | 1.438 | 1.363 | 2.832 | 1.344 |
| Native checked replay (library-specific state), lichess300 | strongest | 1 | 0.979 | 0.979 | 0.979 | 0.979 | 0.979 |
| Native checked replay (library-specific state), lichess300 | shakmaty | 1 | 1.970 | 1.970 | 1.970 | 1.970 | 1.970 |
| Native checked replay (library-specific state), lichess300 | cozy | 1 | 0.979 | 0.979 | 0.979 | 0.979 | 0.979 |
| Native checked replay (library-specific state), lichess300 | chess | 1 | 5.846 | 5.846 | 5.846 | 5.846 | 5.846 |
| Native checked replay (library-specific state), lichess300 | ultra | 1 | 6.275 | 6.275 | 6.275 | 6.275 | 6.275 |
| Native checked replay (library-specific state), lichess300 | ferrum | 1 | 7.131 | 7.131 | 7.131 | 7.131 | 7.131 |
| Native checked replay (library-specific state), seeded | strongest | 1 | 1.018 | 1.018 | 1.018 | 1.018 | 1.018 |
| Native checked replay (library-specific state), seeded | shakmaty | 1 | 2.513 | 2.513 | 2.513 | 2.513 | 2.513 |
| Native checked replay (library-specific state), seeded | cozy | 1 | 1.018 | 1.018 | 1.018 | 1.018 | 1.018 |
| Native checked replay (library-specific state), seeded | chess | 1 | 9.731 | 9.731 | 9.731 | 9.731 | 9.731 |
| Native checked replay (library-specific state), seeded | ultra | 1 | 10.149 | 10.149 | 10.149 | 10.149 | 10.149 |
| Native checked replay (library-specific state), seeded | ferrum | 1 | 11.611 | 11.611 | 11.611 | 11.611 | 11.611 |
| Native trusted replay (library-specific state), lichess300 | strongest | 1 | 0.594 | 0.594 | 0.594 | 0.594 | 0.594 |
| Native trusted replay (library-specific state), lichess300 | shakmaty | 1 | 0.594 | 0.594 | 0.594 | 0.594 | 0.594 |
| Native trusted replay (library-specific state), lichess300 | cozy | 1 | 1.265 | 1.265 | 1.265 | 1.265 | 1.265 |
| Native trusted replay (library-specific state), lichess300 | chess | 1 | 1.728 | 1.728 | 1.728 | 1.728 | 1.728 |
| Native trusted replay (library-specific state), lichess300 | ultra | 1 | 1.384 | 1.384 | 1.384 | 1.384 | 1.384 |
| Native trusted replay (library-specific state), lichess300 | ferrum | 1 | 1.906 | 1.906 | 1.906 | 1.906 | 1.906 |
| Native trusted replay (library-specific state), seeded | strongest | 1 | 1.005 | 1.005 | 1.005 | 1.005 | 1.005 |
| Native trusted replay (library-specific state), seeded | shakmaty | 1 | 1.005 | 1.005 | 1.005 | 1.005 | 1.005 |
| Native trusted replay (library-specific state), seeded | cozy | 1 | 1.596 | 1.596 | 1.596 | 1.596 | 1.596 |
| Native trusted replay (library-specific state), seeded | chess | 1 | 3.202 | 3.202 | 3.202 | 3.202 | 3.202 |
| Native trusted replay (library-specific state), seeded | ultra | 1 | 2.501 | 2.501 | 2.501 | 2.501 | 2.501 |
| Native trusted replay (library-specific state), seeded | ferrum | 1 | 3.803 | 3.803 | 3.803 | 3.803 | 3.803 |
| Cached key read or peer-equivalent query, lichess300 | strongest | 2 | 18.159 | 18.307 | 16.451 | 20.163 | 15.987 |
| Cached key read or peer-equivalent query, lichess300 | shakmaty | 2 | 18.159 | 18.307 | 16.451 | 20.163 | 15.987 |
| Cached key read or peer-equivalent query, seeded | strongest | 2 | 30.232 | 30.776 | 26.167 | 35.385 | 25.015 |
| Cached key read or peer-equivalent query, seeded | shakmaty | 2 | 30.232 | 30.776 | 26.167 | 35.385 | 25.015 |
| Fresh key recomputation, lichess300 | strongest | 1 | 1.363 | 1.363 | 1.363 | 1.363 | 1.363 |
| Fresh key recomputation, lichess300 | shakmaty | 1 | 1.363 | 1.363 | 1.363 | 1.363 | 1.363 |
| Fresh key recomputation, seeded | strongest | 1 | 1.231 | 1.231 | 1.231 | 1.231 | 1.231 |
| Fresh key recomputation, seeded | shakmaty | 1 | 1.231 | 1.231 | 1.231 | 1.231 | 1.231 |

## selected-current-shakmaty031-ubuntu-24.04-arm-native

Paired SHA-256 `df14e58c6de25ae97fc7dadf40756ac7ff4359f76fe95942b66ab60587fde76d`.

### Real Lichess operations: native workload throughput and peer magnitudes

| workload | Giga ns per input position/ply | Giga ops/s | strongest peer | ratio | Shakmaty | Cozy | chess | Ultra | Ferrum |
|---|---:|---:|---|---:|---:|---:|---:|---:|---:|
| corpus_count | 41.515 | 24,087,416 | ultra | 1.344 | 3.384 | 1.758 | 1.992 | 1.344 | 2.209 |
| corpus_fen_parse_explicit_standard | 256.625 | 3,896,738 | shakmaty | 1.113 | 1.113 | 1.377 | N/A | 1.223 | N/A |
| corpus_materialize | 121.511 | 8,229,682 | ultra | 1.219 | 1.300 | 1.495 | 1.901 | 1.219 | 1.390 |
| corpus_san_parse | 40.200 | 24,875,569 | shakmaty | 1.173 | 1.173 | N/A | N/A | N/A | N/A |
| corpus_san_render | 36.115 | 27,689,184 | shakmaty | 1.608 | 1.608 | N/A | N/A | N/A | N/A |
| corpus_uci_sorted | 933.685 | 1,071,025 | ferrum | 1.448 | 2.020 | 2.845 | 2.802 | 2.052 | 1.448 |
| polyglot_key | 1.641 | 609,236,235 | shakmaty | 15.089 | 15.089 | N/A | N/A | N/A | N/A |
| polyglot_recompute | 16.667 | 60,000,526 | shakmaty | 1.485 | 1.485 | N/A | N/A | N/A | N/A |
| repetition_key | 1.845 | 541,999,608 | shakmaty | 13.453 | 13.453 | N/A | N/A | N/A | N/A |
| replay_checked_native | 28.029 | 35,677,751 | cozy | 1.037 | 1.101 | 1.037 | 5.577 | 6.299 | 7.250 |
| replay_trusted_native | 15.221 | 65,698,311 | shakmaty | 0.440 | 0.440 | 1.415 | 1.803 | 1.587 | 1.809 |

Matched replay obligations (Giga and Shakmaty in explicit equal per-ply lane):
| workload | Giga ns/ply | Shakmaty ns/ply | speedup |
|---|---:|---:|---:|
| replay_polyglot_and_checkers_each_ply | 15.738 | 40.541 | 2.576 |
| replay_polyglot_each_ply | 11.268 | 36.296 | 3.221 |

### Category magnitude against strongest and named peers

| Category, corpus scope | peer | operations | geo mean | median | p10 | p90 | worst |
|---|---|---:|---:|---:|---:|---:|---:|
| Fixed-position FEN parse/write, fixed | strongest | 2 | 1.589 | 1.590 | 1.557 | 1.622 | 1.549 |
| Fixed-position FEN parse/write, fixed | shakmaty | 2 | 2.640 | 2.947 | 1.900 | 3.993 | 1.639 |
| Fixed-position FEN parse/write, fixed | cozy | 2 | 4.039 | 5.391 | 2.534 | 8.248 | 1.820 |
| Fixed-position FEN parse/write, fixed | chess | 2 | 8.365 | 15.839 | 5.079 | 26.599 | 2.389 |
| Fixed-position FEN parse/write, fixed | ultra | 2 | 1.640 | 1.643 | 1.568 | 1.718 | 1.549 |
| Fixed-position FEN parse/write, fixed | ferrum | 2 | 2.108 | 2.119 | 1.943 | 2.295 | 1.899 |
| Fixed-position SAN parse/write, fixed | strongest | 2 | 1.650 | 1.744 | 1.294 | 2.193 | 1.181 |
| Fixed-position SAN parse/write, fixed | shakmaty | 2 | 1.650 | 1.744 | 1.294 | 2.193 | 1.181 |
| Fixed-position SAN parse/write, fixed | ultra | 2 | 3.400 | 3.485 | 2.872 | 4.098 | 2.719 |
| Native move count/materialize, fixed | strongest | 3 | 1.351 | 1.356 | 1.203 | 1.519 | 1.164 |
| Native move count/materialize, fixed | shakmaty | 3 | 1.699 | 1.443 | 1.220 | 2.623 | 1.164 |
| Native move count/materialize, fixed | cozy | 3 | 1.628 | 1.604 | 1.595 | 1.671 | 1.593 |
| Native move count/materialize, fixed | chess | 2 | 2.215 | 2.215 | 2.194 | 2.236 | 2.188 |
| Native move count/materialize, fixed | ultra | 2 | 1.591 | 1.604 | 1.439 | 1.770 | 1.397 |
| Native move count/materialize, fixed | ferrum | 2 | 1.838 | 1.865 | 1.611 | 2.119 | 1.547 |
| Native search perft (bulk vs full distinct), fixed | strongest | 3 | 1.554 | 1.539 | 1.535 | 1.580 | 1.534 |
| Native search perft (bulk vs full distinct), fixed | shakmaty | 3 | 2.154 | 2.140 | 1.683 | 2.810 | 1.568 |
| Native search perft (bulk vs full distinct), fixed | cozy | 3 | 1.723 | 1.732 | 1.618 | 1.833 | 1.590 |
| Native search perft (bulk vs full distinct), fixed | chess | 2 | 2.240 | 2.240 | 2.218 | 2.262 | 2.213 |
| Native search perft (bulk vs full distinct), fixed | ultra | 2 | 1.553 | 1.553 | 1.542 | 1.565 | 1.539 |
| Native search perft (bulk vs full distinct), fixed | ferrum | 2 | 2.215 | 2.216 | 2.169 | 2.263 | 2.157 |
| Native apply/undo with maintained library-specific state, fixed | strongest | 2 | 1.393 | 1.413 | 1.224 | 1.602 | 1.177 |
| Native apply/undo with maintained library-specific state, fixed | shakmaty | 1 | 1.276 | 1.276 | 1.276 | 1.276 | 1.276 |
| Native apply/undo with maintained library-specific state, fixed | cozy | 1 | 1.494 | 1.494 | 1.494 | 1.494 | 1.494 |
| Native apply/undo with maintained library-specific state, fixed | chess | 1 | 1.228 | 1.228 | 1.228 | 1.228 | 1.228 |
| Native apply/undo with maintained library-specific state, fixed | ultra | 2 | 2.610 | 2.890 | 1.897 | 3.884 | 1.649 |
| Native apply/undo with maintained library-specific state, fixed | ferrum | 1 | 1.228 | 1.228 | 1.228 | 1.228 | 1.228 |
| Construction and owned snapshot, fixed | strongest | 3 | 1.091 | 1.053 | 0.970 | 1.251 | 0.949 |
| Construction and owned snapshot, fixed | shakmaty | 3 | 1.448 | 1.300 | 1.145 | 1.948 | 1.106 |
| Construction and owned snapshot, fixed | cozy | 3 | 4.626 | 1.258 | 1.076 | 61.356 | 1.030 |
| Construction and owned snapshot, fixed | chess | 3 | 6.226 | 1.314 | 1.102 | 140.385 | 1.049 |
| Construction and owned snapshot, fixed | ultra | 3 | 10.685 | 6.440 | 2.465 | 104.282 | 1.472 |
| Construction and owned snapshot, fixed | ferrum | 3 | 5.199 | 1.053 | 0.972 | 112.329 | 0.952 |
| Real-corpus board operations, lichess300 | strongest | 6 | 1.307 | 1.281 | 1.143 | 1.528 | 1.113 |
| Real-corpus board operations, lichess300 | shakmaty | 6 | 1.629 | 1.454 | 1.143 | 2.702 | 1.113 |
| Real-corpus board operations, lichess300 | cozy | 4 | 1.791 | 1.626 | 1.412 | 2.519 | 1.377 |
| Real-corpus board operations, lichess300 | chess | 3 | 2.197 | 1.992 | 1.919 | 2.640 | 1.901 |
| Real-corpus board operations, lichess300 | ultra | 4 | 1.424 | 1.283 | 1.220 | 1.840 | 1.219 |
| Real-corpus board operations, lichess300 | ferrum | 3 | 1.644 | 1.448 | 1.402 | 2.057 | 1.390 |
| Real-corpus board operations, seeded | strongest | 6 | 1.447 | 1.370 | 1.182 | 1.893 | 1.119 |
| Real-corpus board operations, seeded | shakmaty | 6 | 1.839 | 1.728 | 1.182 | 3.333 | 1.119 |
| Real-corpus board operations, seeded | cozy | 4 | 1.869 | 1.782 | 1.412 | 2.627 | 1.340 |
| Real-corpus board operations, seeded | chess | 3 | 2.345 | 2.342 | 2.012 | 2.752 | 1.929 |
| Real-corpus board operations, seeded | ultra | 4 | 1.513 | 1.455 | 1.219 | 1.963 | 1.200 |
| Real-corpus board operations, seeded | ferrum | 3 | 1.754 | 1.478 | 1.407 | 2.397 | 1.390 |
| Native checked replay (library-specific state), lichess300 | strongest | 1 | 1.037 | 1.037 | 1.037 | 1.037 | 1.037 |
| Native checked replay (library-specific state), lichess300 | shakmaty | 1 | 1.101 | 1.101 | 1.101 | 1.101 | 1.101 |
| Native checked replay (library-specific state), lichess300 | cozy | 1 | 1.037 | 1.037 | 1.037 | 1.037 | 1.037 |
| Native checked replay (library-specific state), lichess300 | chess | 1 | 5.577 | 5.577 | 5.577 | 5.577 | 5.577 |
| Native checked replay (library-specific state), lichess300 | ultra | 1 | 6.299 | 6.299 | 6.299 | 6.299 | 6.299 |
| Native checked replay (library-specific state), lichess300 | ferrum | 1 | 7.250 | 7.250 | 7.250 | 7.250 | 7.250 |
| Native checked replay (library-specific state), seeded | strongest | 1 | 1.109 | 1.109 | 1.109 | 1.109 | 1.109 |
| Native checked replay (library-specific state), seeded | shakmaty | 1 | 1.265 | 1.265 | 1.265 | 1.265 | 1.265 |
| Native checked replay (library-specific state), seeded | cozy | 1 | 1.109 | 1.109 | 1.109 | 1.109 | 1.109 |
| Native checked replay (library-specific state), seeded | chess | 1 | 7.350 | 7.350 | 7.350 | 7.350 | 7.350 |
| Native checked replay (library-specific state), seeded | ultra | 1 | 8.200 | 8.200 | 8.200 | 8.200 | 8.200 |
| Native checked replay (library-specific state), seeded | ferrum | 1 | 9.401 | 9.401 | 9.401 | 9.401 | 9.401 |
| Native trusted replay (library-specific state), lichess300 | strongest | 1 | 0.440 | 0.440 | 0.440 | 0.440 | 0.440 |
| Native trusted replay (library-specific state), lichess300 | shakmaty | 1 | 0.440 | 0.440 | 0.440 | 0.440 | 0.440 |
| Native trusted replay (library-specific state), lichess300 | cozy | 1 | 1.415 | 1.415 | 1.415 | 1.415 | 1.415 |
| Native trusted replay (library-specific state), lichess300 | chess | 1 | 1.803 | 1.803 | 1.803 | 1.803 | 1.803 |
| Native trusted replay (library-specific state), lichess300 | ultra | 1 | 1.587 | 1.587 | 1.587 | 1.587 | 1.587 |
| Native trusted replay (library-specific state), lichess300 | ferrum | 1 | 1.809 | 1.809 | 1.809 | 1.809 | 1.809 |
| Native trusted replay (library-specific state), seeded | strongest | 1 | 0.757 | 0.757 | 0.757 | 0.757 | 0.757 |
| Native trusted replay (library-specific state), seeded | shakmaty | 1 | 0.757 | 0.757 | 0.757 | 0.757 | 0.757 |
| Native trusted replay (library-specific state), seeded | cozy | 1 | 1.925 | 1.925 | 1.925 | 1.925 | 1.925 |
| Native trusted replay (library-specific state), seeded | chess | 1 | 2.778 | 2.778 | 2.778 | 2.778 | 2.778 |
| Native trusted replay (library-specific state), seeded | ultra | 1 | 2.501 | 2.501 | 2.501 | 2.501 | 2.501 |
| Native trusted replay (library-specific state), seeded | ferrum | 1 | 2.869 | 2.869 | 2.869 | 2.869 | 2.869 |
| Cached key read or peer-equivalent query, lichess300 | strongest | 2 | 14.248 | 14.271 | 13.616 | 14.926 | 13.453 |
| Cached key read or peer-equivalent query, lichess300 | shakmaty | 2 | 14.248 | 14.271 | 13.616 | 14.926 | 13.453 |
| Cached key read or peer-equivalent query, seeded | strongest | 2 | 30.421 | 31.193 | 25.676 | 36.711 | 24.296 |
| Cached key read or peer-equivalent query, seeded | shakmaty | 2 | 30.421 | 31.193 | 25.676 | 36.711 | 24.296 |
| Fresh key recomputation, lichess300 | strongest | 1 | 1.485 | 1.485 | 1.485 | 1.485 | 1.485 |
| Fresh key recomputation, lichess300 | shakmaty | 1 | 1.485 | 1.485 | 1.485 | 1.485 | 1.485 |
| Fresh key recomputation, seeded | strongest | 1 | 1.354 | 1.354 | 1.354 | 1.354 | 1.354 |
| Fresh key recomputation, seeded | shakmaty | 1 | 1.354 | 1.354 | 1.354 | 1.354 | 1.354 |

## selected-current-shakmaty031-ubuntu-latest-native

Paired SHA-256 `b107fb321f067e23687fbedca7562d46c2177434f023363753bed37ac1e8c6b7`.

### Real Lichess operations: native workload throughput and peer magnitudes

| workload | Giga ns per input position/ply | Giga ops/s | strongest peer | ratio | Shakmaty | Cozy | chess | Ultra | Ferrum |
|---|---:|---:|---|---:|---:|---:|---:|---:|---:|
| corpus_count | 46.830 | 21,353,646 | ultra | 1.173 | 3.771 | 1.847 | 2.290 | 1.173 | 2.136 |
| corpus_fen_parse_explicit_standard | 285.603 | 3,501,365 | ultra | 1.204 | 1.246 | 1.444 | N/A | 1.204 | N/A |
| corpus_materialize | 153.461 | 6,516,307 | ultra | 1.111 | 1.250 | 1.419 | 1.817 | 1.111 | 1.299 |
| corpus_san_parse | 45.844 | 21,813,103 | shakmaty | 1.137 | 1.137 | N/A | N/A | N/A | N/A |
| corpus_san_render | 44.280 | 22,583,358 | shakmaty | 1.895 | 1.895 | N/A | N/A | N/A | N/A |
| corpus_uci_sorted | 1149.776 | 869,735 | ferrum | 1.725 | 2.322 | 2.951 | 2.856 | 2.306 | 1.725 |
| polyglot_key | 1.481 | 675,272,069 | shakmaty | 16.424 | 16.424 | N/A | N/A | N/A | N/A |
| polyglot_recompute | 18.187 | 54,985,704 | shakmaty | 1.341 | 1.341 | N/A | N/A | N/A | N/A |
| repetition_key | 1.687 | 592,631,160 | shakmaty | 14.601 | 14.601 | N/A | N/A | N/A | N/A |
| replay_checked_native | 36.376 | 27,490,489 | cozy | 0.977 | 1.149 | 0.977 | 5.816 | 5.885 | 6.915 |
| replay_trusted_native | 21.298 | 46,951,844 | shakmaty | 0.553 | 0.553 | 1.255 | 1.668 | 1.296 | 1.810 |

Matched replay obligations (Giga and Shakmaty in explicit equal per-ply lane):
| workload | Giga ns/ply | Shakmaty ns/ply | speedup |
|---|---:|---:|---:|
| replay_polyglot_and_checkers_each_ply | 21.429 | 55.809 | 2.604 |
| replay_polyglot_each_ply | 16.838 | 57.294 | 3.403 |

### Category magnitude against strongest and named peers

| Category, corpus scope | peer | operations | geo mean | median | p10 | p90 | worst |
|---|---|---:|---:|---:|---:|---:|---:|
| Fixed-position FEN parse/write, fixed | strongest | 2 | 1.597 | 1.600 | 1.526 | 1.674 | 1.508 |
| Fixed-position FEN parse/write, fixed | shakmaty | 2 | 2.838 | 3.121 | 2.082 | 4.159 | 1.823 |
| Fixed-position FEN parse/write, fixed | cozy | 2 | 4.187 | 5.757 | 2.596 | 8.918 | 1.806 |
| Fixed-position FEN parse/write, fixed | chess | 2 | 8.730 | 14.844 | 5.240 | 24.448 | 2.839 |
| Fixed-position FEN parse/write, fixed | ultra | 2 | 1.597 | 1.600 | 1.526 | 1.674 | 1.508 |
| Fixed-position FEN parse/write, fixed | ferrum | 2 | 1.849 | 1.852 | 1.772 | 1.931 | 1.752 |
| Fixed-position SAN parse/write, fixed | strongest | 2 | 1.658 | 1.689 | 1.431 | 1.946 | 1.367 |
| Fixed-position SAN parse/write, fixed | shakmaty | 2 | 1.912 | 2.021 | 1.498 | 2.544 | 1.367 |
| Fixed-position SAN parse/write, fixed | ultra | 2 | 2.937 | 3.124 | 2.273 | 3.975 | 2.060 |
| Native move count/materialize, fixed | strongest | 3 | 1.366 | 1.309 | 1.282 | 1.485 | 1.275 |
| Native move count/materialize, fixed | shakmaty | 3 | 1.849 | 1.465 | 1.313 | 3.002 | 1.275 |
| Native move count/materialize, fixed | cozy | 3 | 1.669 | 1.699 | 1.592 | 1.739 | 1.565 |
| Native move count/materialize, fixed | chess | 2 | 2.495 | 2.501 | 2.359 | 2.644 | 2.323 |
| Native move count/materialize, fixed | ultra | 2 | 1.525 | 1.538 | 1.377 | 1.698 | 1.337 |
| Native move count/materialize, fixed | ferrum | 2 | 1.831 | 1.849 | 1.642 | 2.057 | 1.590 |
| Native search perft (bulk vs full distinct), fixed | strongest | 3 | 1.573 | 1.595 | 1.534 | 1.604 | 1.518 |
| Native search perft (bulk vs full distinct), fixed | shakmaty | 3 | 2.314 | 2.346 | 1.754 | 3.101 | 1.606 |
| Native search perft (bulk vs full distinct), fixed | cozy | 3 | 1.750 | 1.772 | 1.639 | 1.861 | 1.606 |
| Native search perft (bulk vs full distinct), fixed | chess | 2 | 2.510 | 2.515 | 2.399 | 2.630 | 2.370 |
| Native search perft (bulk vs full distinct), fixed | ultra | 2 | 1.580 | 1.580 | 1.556 | 1.604 | 1.550 |
| Native search perft (bulk vs full distinct), fixed | ferrum | 2 | 2.240 | 2.240 | 2.203 | 2.277 | 2.194 |
| Native apply/undo with maintained library-specific state, fixed | strongest | 2 | 1.330 | 1.331 | 1.288 | 1.374 | 1.277 |
| Native apply/undo with maintained library-specific state, fixed | shakmaty | 1 | 2.529 | 2.529 | 2.529 | 2.529 | 2.529 |
| Native apply/undo with maintained library-specific state, fixed | cozy | 1 | 1.385 | 1.385 | 1.385 | 1.385 | 1.385 |
| Native apply/undo with maintained library-specific state, fixed | chess | 1 | 1.537 | 1.537 | 1.537 | 1.537 | 1.537 |
| Native apply/undo with maintained library-specific state, fixed | ultra | 2 | 2.397 | 2.888 | 1.599 | 4.177 | 1.277 |
| Native apply/undo with maintained library-specific state, fixed | ferrum | 1 | 1.683 | 1.683 | 1.683 | 1.683 | 1.683 |
| Construction and owned snapshot, fixed | strongest | 3 | 1.213 | 1.247 | 1.161 | 1.254 | 1.140 |
| Construction and owned snapshot, fixed | shakmaty | 3 | 1.726 | 1.977 | 1.400 | 2.052 | 1.256 |
| Construction and owned snapshot, fixed | cozy | 3 | 5.143 | 1.381 | 1.274 | 63.418 | 1.248 |
| Construction and owned snapshot, fixed | chess | 3 | 7.193 | 1.328 | 1.265 | 179.815 | 1.249 |
| Construction and owned snapshot, fixed | ultra | 3 | 14.817 | 5.832 | 4.380 | 112.263 | 4.017 |
| Construction and owned snapshot, fixed | ferrum | 3 | 6.235 | 1.275 | 1.256 | 121.826 | 1.251 |
| Real-corpus board operations, lichess300 | strongest | 6 | 1.342 | 1.189 | 1.124 | 1.810 | 1.111 |
| Real-corpus board operations, lichess300 | shakmaty | 6 | 1.757 | 1.572 | 1.191 | 3.047 | 1.137 |
| Real-corpus board operations, lichess300 | cozy | 4 | 1.828 | 1.646 | 1.427 | 2.620 | 1.419 |
| Real-corpus board operations, lichess300 | chess | 3 | 2.282 | 2.290 | 1.911 | 2.743 | 1.817 |
| Real-corpus board operations, lichess300 | ultra | 4 | 1.379 | 1.189 | 1.130 | 1.975 | 1.111 |
| Real-corpus board operations, lichess300 | ferrum | 3 | 1.685 | 1.725 | 1.384 | 2.054 | 1.299 |
| Real-corpus board operations, seeded | strongest | 6 | 1.620 | 1.496 | 1.214 | 2.420 | 1.206 |
| Real-corpus board operations, seeded | shakmaty | 6 | 2.126 | 1.840 | 1.281 | 4.469 | 1.264 |
| Real-corpus board operations, seeded | cozy | 4 | 1.922 | 1.814 | 1.481 | 2.668 | 1.427 |
| Real-corpus board operations, seeded | chess | 3 | 2.796 | 2.886 | 2.284 | 3.419 | 2.133 |
| Real-corpus board operations, seeded | ultra | 4 | 1.588 | 1.553 | 1.211 | 2.169 | 1.206 |
| Real-corpus board operations, seeded | ferrum | 3 | 1.937 | 1.694 | 1.459 | 2.791 | 1.400 |
| Native checked replay (library-specific state), lichess300 | strongest | 1 | 0.977 | 0.977 | 0.977 | 0.977 | 0.977 |
| Native checked replay (library-specific state), lichess300 | shakmaty | 1 | 1.149 | 1.149 | 1.149 | 1.149 | 1.149 |
| Native checked replay (library-specific state), lichess300 | cozy | 1 | 0.977 | 0.977 | 0.977 | 0.977 | 0.977 |
| Native checked replay (library-specific state), lichess300 | chess | 1 | 5.816 | 5.816 | 5.816 | 5.816 | 5.816 |
| Native checked replay (library-specific state), lichess300 | ultra | 1 | 5.885 | 5.885 | 5.885 | 5.885 | 5.885 |
| Native checked replay (library-specific state), lichess300 | ferrum | 1 | 6.915 | 6.915 | 6.915 | 6.915 | 6.915 |
| Native checked replay (library-specific state), seeded | strongest | 1 | 1.053 | 1.053 | 1.053 | 1.053 | 1.053 |
| Native checked replay (library-specific state), seeded | shakmaty | 1 | 1.753 | 1.753 | 1.753 | 1.753 | 1.753 |
| Native checked replay (library-specific state), seeded | cozy | 1 | 1.053 | 1.053 | 1.053 | 1.053 | 1.053 |
| Native checked replay (library-specific state), seeded | chess | 1 | 9.780 | 9.780 | 9.780 | 9.780 | 9.780 |
| Native checked replay (library-specific state), seeded | ultra | 1 | 9.695 | 9.695 | 9.695 | 9.695 | 9.695 |
| Native checked replay (library-specific state), seeded | ferrum | 1 | 11.451 | 11.451 | 11.451 | 11.451 | 11.451 |
| Native trusted replay (library-specific state), lichess300 | strongest | 1 | 0.553 | 0.553 | 0.553 | 0.553 | 0.553 |
| Native trusted replay (library-specific state), lichess300 | shakmaty | 1 | 0.553 | 0.553 | 0.553 | 0.553 | 0.553 |
| Native trusted replay (library-specific state), lichess300 | cozy | 1 | 1.255 | 1.255 | 1.255 | 1.255 | 1.255 |
| Native trusted replay (library-specific state), lichess300 | chess | 1 | 1.668 | 1.668 | 1.668 | 1.668 | 1.668 |
| Native trusted replay (library-specific state), lichess300 | ultra | 1 | 1.296 | 1.296 | 1.296 | 1.296 | 1.296 |
| Native trusted replay (library-specific state), lichess300 | ferrum | 1 | 1.810 | 1.810 | 1.810 | 1.810 | 1.810 |
| Native trusted replay (library-specific state), seeded | strongest | 1 | 1.069 | 1.069 | 1.069 | 1.069 | 1.069 |
| Native trusted replay (library-specific state), seeded | shakmaty | 1 | 1.069 | 1.069 | 1.069 | 1.069 | 1.069 |
| Native trusted replay (library-specific state), seeded | cozy | 1 | 1.694 | 1.694 | 1.694 | 1.694 | 1.694 |
| Native trusted replay (library-specific state), seeded | chess | 1 | 3.183 | 3.183 | 3.183 | 3.183 | 3.183 |
| Native trusted replay (library-specific state), seeded | ultra | 1 | 2.369 | 2.369 | 2.369 | 2.369 | 2.369 |
| Native trusted replay (library-specific state), seeded | ferrum | 1 | 3.753 | 3.753 | 3.753 | 3.753 | 3.753 |
| Cached key read or peer-equivalent query, lichess300 | strongest | 2 | 15.486 | 15.513 | 14.783 | 16.242 | 14.601 |
| Cached key read or peer-equivalent query, lichess300 | shakmaty | 2 | 15.486 | 15.513 | 14.783 | 16.242 | 14.601 |
| Cached key read or peer-equivalent query, seeded | strongest | 2 | 28.678 | 29.275 | 24.568 | 33.982 | 23.392 |
| Cached key read or peer-equivalent query, seeded | shakmaty | 2 | 28.678 | 29.275 | 24.568 | 33.982 | 23.392 |
| Fresh key recomputation, lichess300 | strongest | 1 | 1.341 | 1.341 | 1.341 | 1.341 | 1.341 |
| Fresh key recomputation, lichess300 | shakmaty | 1 | 1.341 | 1.341 | 1.341 | 1.341 | 1.341 |
| Fresh key recomputation, seeded | strongest | 1 | 1.204 | 1.204 | 1.204 | 1.204 | 1.204 |
| Fresh key recomputation, seeded | shakmaty | 1 | 1.204 | 1.204 | 1.204 | 1.204 | 1.204 |

## Actual downstream database workflows — same 100,000 games, same observable outputs

[52411144176](https://github.com/forceply/gigachess-rs/actions/runs/52411144176), exact public Lichess first100k canonical source, published consumer revisions and exact lock except GigaChess source. All engines have exact starting Board96 and all mainline move bytes/digest `29e24eb5f2edc337a8a397580a5a46bd54198a5cfbf9a0103bc16ca0da59a7f6`, 6,717,385 plies, query totals/first25 ordered IDs and opening continuation counts. This is not full annotation/metadata parity. PGN stream, resident/disk, SCID SI4 and PlyByte Compact/Balanced/Extended have different storage/IO obligations; no apples-to-oranges combined ranking. CBVault classic/modern separate owned synthetic data. Absolute latencies below are same observed output within each engine, old 0.6 vs selected. RSS is whole-process max resident set median of two fresh processes (MiB), not isolated board memory. Import/export have two process measurements, **no claimed robust p95**. Query median/p95 from 30 pooled samples (two processes ×15, nearest-rank p95).

### native-combined-consumer-070-ubuntu-24.04-arm-real

| Engine/mode | workflow | 0.6 ms | selected ms | speedup | selected games/s | selected peak RSS MiB |
|---|---|---:|---:|---:|---:|---:|
| balanced | /canonical_file_export/additional_file_fsync_ns | 223.359 | 223.094 | 1.001 | N/A | 135.80 |
| balanced | /canonical_file_export/write_flush_ns | 1568.513 | 1531.731 | 1.024 | 65,286 | 135.80 |
| balanced | /create_and_import_ns | 4905.555 | 4935.564 | 0.994 | 20,261 | 135.80 |
| balanced | /distribution_compact_copy_ns | 289.546 | 279.456 | 1.036 | N/A | 135.80 |
| balanced | /measurements/all_records_mainline_decode_ns | 392.495 | 391.135 | 1.003 | 255,666 | 135.80 |
| balanced | /open_ns | 0.194 | 0.192 | 1.007 | N/A | 135.80 |
| balanced | /profile_build_ns | 5644.227 | 5586.254 | 1.010 | 17,901 | 135.80 |
| compact | /canonical_file_export/additional_file_fsync_ns | 306.534 | 280.177 | 1.094 | N/A | 73.37 |
| compact | /canonical_file_export/write_flush_ns | 1580.636 | 1578.395 | 1.001 | 63,355 | 73.37 |
| compact | /create_and_import_ns | 5412.421 | 5010.650 | 1.080 | 19,957 | 73.37 |
| compact | /distribution_compact_copy_ns | 416.880 | 403.405 | 1.033 | N/A | 73.37 |
| compact | /measurements/all_records_mainline_decode_ns | 389.521 | 391.339 | 0.995 | 255,533 | 73.37 |
| compact | /open_ns | 0.155 | 0.144 | 1.080 | N/A | 73.37 |
| extended | /canonical_file_export/additional_file_fsync_ns | 225.433 | 218.381 | 1.032 | N/A | 758.89 |
| extended | /canonical_file_export/write_flush_ns | 1530.798 | 1525.230 | 1.004 | 65,564 | 758.89 |
| extended | /create_and_import_ns | 4666.324 | 4697.713 | 0.993 | 21,287 | 758.89 |
| extended | /distribution_compact_copy_ns | 321.061 | 302.431 | 1.062 | N/A | 758.89 |
| extended | /measurements/all_records_mainline_decode_ns | 388.805 | 388.923 | 1.000 | 257,121 | 758.89 |
| extended | /open_ns | 0.197 | 0.189 | 1.039 | N/A | 758.89 |
| extended | /profile_build_ns | 14328.604 | 14327.765 | 1.000 | 6,979 | 758.89 |
| pgn-disk | /index_build_ns | 1371.854 | 1364.330 | 1.006 | 73,296 | 39.23 |
| pgn-disk | /measurements/all_records_mainline_decode_ns | 1896.239 | 1883.254 | 1.007 | 53,100 | 39.23 |
| pgn-disk | /open_ns | 386.738 | 386.972 | 0.999 | N/A | 39.23 |
| pgn-resident | /canonical_file_export/additional_file_fsync_ns | 315.709 | 254.458 | 1.241 | N/A | 298.43 |
| pgn-resident | /canonical_file_export/write_flush_ns | 7443.646 | 7202.223 | 1.034 | 13,885 | 298.43 |
| pgn-resident | /measurements/all_records_mainline_decode_ns | 1572.480 | 1591.422 | 0.988 | 62,837 | 298.43 |
| pgn-resident | /open_and_ingest_ns | 603.275 | 606.616 | 0.994 | 164,849 | 298.43 |
| pgn-stream | /measurements/combined_stream_ns | 1922.673 | 1911.884 | 1.006 | 52,304 | 4.81 |
| pgn-stream | /measurements/read_and_digest_excluding_write_ns | 1006.794 | 1007.886 | 0.999 | 99,218 | 4.81 |
| pgn-stream | /measurements/write_to_hash_sink_ns | 915.879 | 903.998 | 1.013 | 110,620 | 4.81 |
| pgn-stream | /stream_file_copy/additional_file_fsync_ns | 234.843 | 219.923 | 1.068 | N/A | 4.81 |
| pgn-stream | /stream_file_copy/write_flush_ns | 1695.110 | 1693.910 | 1.001 | 59,035 | 4.81 |
| scidvault | /fresh_si4_export_ns | 1156.334 | 1126.887 | 1.026 | 88,740 | 1087.44 |
| scidvault | /measurements/all_records_mainline_decode_ns | 697.679 | 706.883 | 0.987 | 141,466 | 1087.44 |
| scidvault | /open_ns | 3.632 | 3.646 | 0.996 | N/A | 1087.44 |
| scidvault | /prepare_records_ns | 1219.858 | 1227.864 | 0.993 | 81,442 | 1087.44 |

Query latencies, exact same first25/order/continuations:
| Engine/mode | query | 0.6 median ms | selected median ms | speedup | 0.6 p95 ms | selected p95 ms |
|---|---|---:|---:|---:|---:|---:|
| balanced | all | 0.002 | 0.002 | 0.994 | 0.003 | 0.003 |
| balanced | e4 | 0.022 | 0.021 | 1.006 | 0.035 | 0.026 |
| balanced | opening_e4 | 63.952 | 63.716 | 1.004 | 64.221 | 64.102 |
| balanced | opening_e4_prepared | 0.003 | 0.003 | 0.978 | 0.013 | 0.013 |
| balanced | opening_root | 0.011 | 0.011 | 0.999 | 0.012 | 0.012 |
| balanced | opening_root_prepared | 0.003 | 0.003 | 1.000 | 0.004 | 0.004 |
| balanced | root | 0.002 | 0.002 | 0.987 | 0.002 | 0.002 |
| balanced | white_elo_2500 | 0.003 | 0.003 | 0.995 | 0.004 | 0.004 |
| balanced | white_elo_2500_and_e4 | 0.189 | 0.196 | 0.967 | 0.200 | 0.209 |
| compact | all | 0.001 | 0.001 | 0.985 | 0.002 | 0.002 |
| compact | e4 | 66.376 | 66.474 | 0.999 | 66.757 | 66.728 |
| compact | opening_e4 | 725.898 | 719.840 | 1.008 | 731.718 | 728.532 |
| compact | opening_e4_prepared | 0.002 | 0.002 | 0.968 | 0.011 | 0.012 |
| compact | opening_root | 0.010 | 0.010 | 0.988 | 0.012 | 0.013 |
| compact | opening_root_prepared | 0.002 | 0.002 | 0.977 | 0.004 | 0.004 |
| compact | root | 0.001 | 0.001 | 0.994 | 0.002 | 0.002 |
| compact | white_elo_2500 | 17.913 | 17.756 | 1.009 | 18.434 | 17.824 |
| compact | white_elo_2500_and_e4 | 17.410 | 17.453 | 0.998 | 17.532 | 17.537 |
| extended | all | 0.002 | 0.002 | 0.992 | 0.003 | 0.003 |
| extended | e4 | 0.022 | 0.022 | 1.001 | 0.025 | 0.025 |
| extended | opening_e4 | 63.344 | 63.942 | 0.991 | 63.847 | 65.036 |
| extended | opening_e4_prepared | 0.003 | 0.003 | 1.001 | 0.013 | 0.013 |
| extended | opening_root | 0.011 | 0.011 | 1.014 | 0.012 | 0.014 |
| extended | opening_root_prepared | 0.003 | 0.003 | 0.992 | 0.004 | 0.004 |
| extended | root | 0.002 | 0.002 | 1.019 | 0.002 | 0.002 |
| extended | white_elo_2500 | 0.003 | 0.003 | 1.006 | 0.003 | 0.003 |
| extended | white_elo_2500_and_e4 | 0.191 | 0.195 | 0.982 | 0.203 | 0.206 |
| pgn-disk | all | 2.955 | 2.991 | 0.988 | 3.155 | 3.149 |
| pgn-disk | e4 | 1291.107 | 1291.400 | 1.000 | 1300.503 | 1297.940 |
| pgn-disk | opening_e4 | 3182.040 | 3200.537 | 0.994 | 3196.960 | 3229.821 |
| pgn-disk | opening_e4_prepared | 629.957 | 628.256 | 1.003 | 633.928 | 632.693 |
| pgn-disk | opening_root | 3239.448 | 3203.555 | 1.011 | 3267.962 | 3223.756 |
| pgn-disk | opening_root_prepared | 1051.633 | 1061.546 | 0.991 | 1055.548 | 1067.789 |
| pgn-disk | root | 1293.646 | 1307.380 | 0.989 | 1306.051 | 1315.699 |
| pgn-disk | white_elo_2500 | 2.572 | 2.573 | 1.000 | 2.607 | 2.613 |
| pgn-disk | white_elo_2500_and_e4 | 7.742 | 7.641 | 1.013 | 8.037 | 7.878 |
| pgn-resident | all | 3.726 | 3.727 | 1.000 | 3.781 | 3.798 |
| pgn-resident | e4 | 202.608 | 203.826 | 0.994 | 202.948 | 204.156 |
| pgn-resident | opening_e4 | 34.542 | 36.553 | 0.945 | 37.823 | 40.015 |
| pgn-resident | opening_e4_prepared | 1.416 | 1.278 | 1.108 | 2.002 | 2.098 |
| pgn-resident | opening_root | 24.043 | 26.700 | 0.900 | 32.552 | 31.004 |
| pgn-resident | opening_root_prepared | 1.673 | 1.649 | 1.014 | 1.768 | 1.762 |
| pgn-resident | root | 199.631 | 201.182 | 0.992 | 199.964 | 201.623 |
| pgn-resident | white_elo_2500 | 0.000 | 0.000 | 1.021 | 0.000 | 0.000 |
| pgn-resident | white_elo_2500_and_e4 | 0.001 | 0.001 | 1.047 | 0.001 | 0.001 |
| scidvault | all | 0.580 | 0.583 | 0.994 | 0.598 | 0.598 |
| scidvault | e4 | 271.048 | 272.926 | 0.993 | 271.257 | 273.327 |
| scidvault | opening_e4 | 953.758 | 951.111 | 1.003 | 956.233 | 952.124 |
| scidvault | opening_e4_prepared | 1.302 | 1.300 | 1.002 | 1.335 | 1.343 |
| scidvault | opening_root | 916.005 | 915.605 | 1.000 | 918.273 | 917.290 |
| scidvault | opening_root_prepared | 1.932 | 1.929 | 1.002 | 1.945 | 1.944 |
| scidvault | root | 268.059 | 270.246 | 0.992 | 268.422 | 270.677 |
| scidvault | white_elo_2500 | 1.741 | 1.760 | 0.989 | 1.753 | 1.778 |
| scidvault | white_elo_2500_and_e4 | 4.876 | 4.748 | 1.027 | 5.317 | 5.182 |

### native-combined-consumer-070-ubuntu-latest-real

| Engine/mode | workflow | 0.6 ms | selected ms | speedup | selected games/s | selected peak RSS MiB |
|---|---|---:|---:|---:|---:|---:|
| balanced | /canonical_file_export/additional_file_fsync_ns | 21.758 | 25.056 | 0.868 | N/A | 136.47 |
| balanced | /canonical_file_export/write_flush_ns | 1583.331 | 1567.221 | 1.010 | 63,807 | 136.47 |
| balanced | /create_and_import_ns | 4454.232 | 4454.951 | 1.000 | 22,447 | 136.47 |
| balanced | /distribution_compact_copy_ns | 58.897 | 52.865 | 1.114 | N/A | 136.47 |
| balanced | /measurements/all_records_mainline_decode_ns | 383.883 | 373.912 | 1.027 | 267,443 | 136.47 |
| balanced | /open_ns | 0.156 | 0.167 | 0.936 | N/A | 136.47 |
| balanced | /profile_build_ns | 6447.093 | 6373.440 | 1.012 | 15,690 | 136.47 |
| compact | /canonical_file_export/additional_file_fsync_ns | 24.183 | 31.037 | 0.779 | N/A | 74.61 |
| compact | /canonical_file_export/write_flush_ns | 1563.505 | 1562.396 | 1.001 | 64,004 | 74.61 |
| compact | /create_and_import_ns | 4501.610 | 4503.649 | 1.000 | 22,204 | 74.61 |
| compact | /distribution_compact_copy_ns | 39.142 | 31.332 | 1.249 | N/A | 74.61 |
| compact | /measurements/all_records_mainline_decode_ns | 369.501 | 366.721 | 1.008 | 272,687 | 74.61 |
| compact | /open_ns | 0.128 | 0.118 | 1.088 | N/A | 74.61 |
| extended | /canonical_file_export/additional_file_fsync_ns | 30.823 | 18.747 | 1.644 | N/A | 759.64 |
| extended | /canonical_file_export/write_flush_ns | 1575.918 | 1596.785 | 0.987 | 62,626 | 759.64 |
| extended | /create_and_import_ns | 4457.022 | 4487.663 | 0.993 | 22,283 | 759.64 |
| extended | /distribution_compact_copy_ns | 60.898 | 58.424 | 1.042 | N/A | 759.64 |
| extended | /measurements/all_records_mainline_decode_ns | 381.492 | 378.072 | 1.009 | 264,500 | 759.64 |
| extended | /open_ns | 0.168 | 0.163 | 1.032 | N/A | 759.64 |
| extended | /profile_build_ns | 16403.542 | 16401.696 | 1.000 | 6,097 | 759.64 |
| pgn-disk | /index_build_ns | 1640.252 | 1633.457 | 1.004 | 61,220 | 39.97 |
| pgn-disk | /measurements/all_records_mainline_decode_ns | 2388.045 | 2405.877 | 0.993 | 41,565 | 39.97 |
| pgn-disk | /open_ns | 484.269 | 485.465 | 0.998 | N/A | 39.97 |
| pgn-resident | /canonical_file_export/additional_file_fsync_ns | 24.507 | 25.463 | 0.962 | N/A | 299.31 |
| pgn-resident | /canonical_file_export/write_flush_ns | 6345.276 | 6544.139 | 0.970 | 15,281 | 299.31 |
| pgn-resident | /measurements/all_records_mainline_decode_ns | 1488.805 | 1583.468 | 0.940 | 63,153 | 299.31 |
| pgn-resident | /open_and_ingest_ns | 1008.218 | 1006.363 | 1.002 | 99,368 | 299.31 |
| pgn-stream | /measurements/combined_stream_ns | 2060.840 | 2072.788 | 0.994 | 48,244 | 5.89 |
| pgn-stream | /measurements/read_and_digest_excluding_write_ns | 1134.586 | 1130.795 | 1.003 | 88,433 | 5.89 |
| pgn-stream | /measurements/write_to_hash_sink_ns | 926.254 | 941.992 | 0.983 | 106,158 | 5.89 |
| pgn-stream | /stream_file_copy/additional_file_fsync_ns | 23.123 | 23.939 | 0.966 | N/A | 5.89 |
| pgn-stream | /stream_file_copy/write_flush_ns | 2066.457 | 2090.411 | 0.989 | 47,837 | 5.89 |
| scidvault | /fresh_si4_export_ns | 1051.062 | 1038.271 | 1.012 | 96,314 | 1088.53 |
| scidvault | /measurements/all_records_mainline_decode_ns | 788.590 | 786.601 | 1.003 | 127,129 | 1088.53 |
| scidvault | /open_ns | 3.032 | 3.060 | 0.991 | N/A | 1088.53 |
| scidvault | /prepare_records_ns | 1543.267 | 1547.329 | 0.997 | 64,628 | 1088.53 |

Query latencies, exact same first25/order/continuations:
| Engine/mode | query | 0.6 median ms | selected median ms | speedup | 0.6 p95 ms | selected p95 ms |
|---|---|---:|---:|---:|---:|---:|
| balanced | all | 0.002 | 0.002 | 0.979 | 0.003 | 0.003 |
| balanced | e4 | 0.029 | 0.029 | 0.996 | 0.035 | 0.033 |
| balanced | opening_e4 | 70.660 | 63.734 | 1.109 | 73.542 | 68.745 |
| balanced | opening_e4_prepared | 0.003 | 0.003 | 0.998 | 0.009 | 0.007 |
| balanced | opening_root | 0.011 | 0.010 | 1.004 | 0.012 | 0.012 |
| balanced | opening_root_prepared | 0.003 | 0.003 | 0.998 | 0.004 | 0.004 |
| balanced | root | 0.002 | 0.002 | 0.970 | 0.002 | 0.002 |
| balanced | white_elo_2500 | 0.003 | 0.003 | 0.958 | 0.003 | 0.003 |
| balanced | white_elo_2500_and_e4 | 0.244 | 0.244 | 1.000 | 0.266 | 0.267 |
| compact | all | 0.001 | 0.001 | 0.992 | 0.002 | 0.002 |
| compact | e4 | 73.905 | 74.695 | 0.989 | 74.764 | 78.634 |
| compact | opening_e4 | 725.511 | 725.978 | 0.999 | 739.743 | 731.277 |
| compact | opening_e4_prepared | 0.002 | 0.002 | 0.974 | 0.007 | 0.007 |
| compact | opening_root | 0.010 | 0.009 | 1.006 | 0.012 | 0.013 |
| compact | opening_root_prepared | 0.002 | 0.002 | 0.971 | 0.004 | 0.003 |
| compact | root | 0.001 | 0.001 | 1.037 | 0.002 | 0.002 |
| compact | white_elo_2500 | 17.947 | 19.294 | 0.930 | 19.676 | 19.962 |
| compact | white_elo_2500_and_e4 | 17.730 | 19.302 | 0.919 | 19.219 | 19.775 |
| extended | all | 0.002 | 0.002 | 0.917 | 0.003 | 0.003 |
| extended | e4 | 0.029 | 0.029 | 0.999 | 0.036 | 0.036 |
| extended | opening_e4 | 68.686 | 69.570 | 0.987 | 71.564 | 70.926 |
| extended | opening_e4_prepared | 0.003 | 0.003 | 1.013 | 0.009 | 0.011 |
| extended | opening_root | 0.010 | 0.010 | 0.993 | 0.012 | 0.013 |
| extended | opening_root_prepared | 0.003 | 0.003 | 1.008 | 0.004 | 0.004 |
| extended | root | 0.002 | 0.002 | 0.919 | 0.002 | 0.002 |
| extended | white_elo_2500 | 0.003 | 0.003 | 0.948 | 0.004 | 0.006 |
| extended | white_elo_2500_and_e4 | 0.248 | 0.246 | 1.007 | 0.267 | 0.267 |
| pgn-disk | all | 3.123 | 3.199 | 0.976 | 3.192 | 3.262 |
| pgn-disk | e4 | 1599.077 | 1605.191 | 0.996 | 1612.859 | 1619.407 |
| pgn-disk | opening_e4 | 3953.591 | 3963.851 | 0.997 | 3989.511 | 4001.391 |
| pgn-disk | opening_e4_prepared | 787.717 | 785.689 | 1.003 | 808.726 | 790.262 |
| pgn-disk | opening_root | 3964.844 | 3975.132 | 0.997 | 4009.127 | 3995.337 |
| pgn-disk | opening_root_prepared | 1311.059 | 1314.561 | 0.997 | 1328.882 | 1322.247 |
| pgn-disk | root | 1606.842 | 1610.653 | 0.998 | 1632.052 | 1625.088 |
| pgn-disk | white_elo_2500 | 2.798 | 2.834 | 0.987 | 2.859 | 2.874 |
| pgn-disk | white_elo_2500_and_e4 | 8.995 | 9.042 | 0.995 | 9.220 | 9.127 |
| pgn-resident | all | 5.118 | 5.109 | 1.002 | 5.188 | 5.166 |
| pgn-resident | e4 | 266.279 | 268.489 | 0.992 | 267.210 | 270.590 |
| pgn-resident | opening_e4 | 34.076 | 38.680 | 0.881 | 36.223 | 49.493 |
| pgn-resident | opening_e4_prepared | 2.255 | 2.561 | 0.881 | 2.407 | 2.742 |
| pgn-resident | opening_root | 25.933 | 26.415 | 0.982 | 29.738 | 28.962 |
| pgn-resident | opening_root_prepared | 1.983 | 2.030 | 0.977 | 2.102 | 2.081 |
| pgn-resident | root | 261.477 | 263.054 | 0.994 | 266.064 | 269.452 |
| pgn-resident | white_elo_2500 | 0.000 | 0.000 | 1.059 | 0.000 | 0.001 |
| pgn-resident | white_elo_2500_and_e4 | 0.001 | 0.001 | 0.960 | 0.002 | 0.002 |
| scidvault | all | 0.833 | 0.801 | 1.040 | 0.860 | 0.836 |
| scidvault | e4 | 331.730 | 331.719 | 1.000 | 335.874 | 334.821 |
| scidvault | opening_e4 | 1146.894 | 1153.796 | 0.994 | 1159.580 | 1162.450 |
| scidvault | opening_e4_prepared | 1.569 | 1.588 | 0.988 | 1.593 | 1.599 |
| scidvault | opening_root | 1090.774 | 1106.647 | 0.986 | 1099.413 | 1115.232 |
| scidvault | opening_root_prepared | 2.344 | 2.360 | 0.993 | 2.367 | 2.411 |
| scidvault | root | 326.873 | 326.920 | 1.000 | 330.399 | 329.757 |
| scidvault | white_elo_2500 | 2.349 | 2.387 | 0.984 | 2.364 | 2.426 |
| scidvault | white_elo_2500_and_e4 | 5.231 | 5.420 | 0.965 | 5.345 | 5.706 |

## Disposition and how to present this evidence

Current real native measured wins can credibly show magnitudes: FEN, legal move count/materialization and SAN render improvements, native combined Polyglot+checkers and full state replay obligations, and efficient exact byte transfer. Do not combine native trusted replay with fully matched cached-state workloads. Explicitly acknowledge Shakmaty native trusted replay, Ferrum smaller native snapshots, and occasional close peer races. End-to-end data demonstrate current selected source is generally near-neutral versus 0.6; there is not evidence for a broad database speedup. Stable x64 PGN resident ordinary opening-e4 regression (previous per-process median ratio .8788×), with borderline all-record decode .9402×, requires repeated qualification and is not accepted. macOS broad timings are unstable with one targeted promotion count guard outstanding. Additional research independent of frozen candidate; no web or package marketing claim before completed review.
