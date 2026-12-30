# Published GigaChess WASM 0.1.0 — hosted x64 / ARM64 independent remeasurement

> **Subsequent API correction (published 1.4.0):** Historical timing values below remain unchanged. A later independent runtime check established that UltraChess public `moves({raw:true})` returns an owned ordinary JS Array, not a borrowed WASM typed view, and `legalMoveCount()` is available. Older borrowed-view and count N/A labels describe the original interpretation/omission, not the actual API. Public fresh packed lists both own their result but use different numeric representations; the Ultra public Array is faster in that measured cell. The copy into caller-owned typed storage is a separate workflow. See [expanded peer measurements, ownership witness and direct count row](../wasm-0.1.0-expanded-peers-cloud-x64/README.md).

[Run 52857971684](https://github.com/forceply/gigachess-rs/actions/runs/52857971684) completed SUCCESS on both registry benchmark jobs. The read-only staged-inspection job was intentionally skipped. Each independently fetched the actual public npm registry package, checked registry SHA-512 integrity and exact canonical SHA-256 b5041aa1adfad0e9e10cab03ff2dc5aa49f52bac9b57c2e0232f08253066cde6, then installed it and ran the immutable harness. No build or publication during this run. All raw receipts are copied unchanged from artifact 18285967497 (x64) and 18286365319 (ARM64), with checksums and manifest. Node x64 24.22.3; ARM64 24.24.0. GigaChess JS 0.10.1 and UltraChess 1.4.0. These are distinct hosted environments, not merged with the independent cloud x64 sample.

Warm paired seven-repeat medians in ms, lower better:

| Workload | x64 JS | x64 WASM | x64 Ultra | ARM JS | ARM WASM | ARM Ultra |
|---|---:|---:|---:|---:|---:|---:|
| Count | 74.26 | 10.07 | N/A | 104.33 | 23.61 | N/A |
| Caller-owned lists | 103.04 | 38.17 | 66.85 | 157.37 | 94.54 | 131.49 |
| Allocated vs raw borrowed (different ownership) | 162.16 | 87.15 | 50.17 | 259.28 | 185.05 | 111.25 |
| Start perft D4×10 | 23.60 | 3.89 | 6.48 | 30.11 | 7.63 | 14.72 |
| Kiwipete perft D4×10 | 367.70 | 52.88 | 70.92 | 457.66 | 107.56 | 159.00 |
| Checked SAN replay (300 real games ×10, normalized FEN) | 68.23 | 30.94 | 208.82 | 84.32 | 43.62 | 294.11 |
| Checked Move2→Board96 batch | 31.12 | 7.12 | N/A | 41.66 | 10.31 | N/A |

Node cold fully-ready medians x64 JS28.84/WASM8.74/Ultra351.79 ms; ARM JS32.72/WASM8.94/Ultra304.99 ms. Browser actual Chromium151.0.7922.34, Firefox153.0, WebKit26.5 installed Vite consumer smoke all pass. Chromium measured 36 desktop/cache/mobile-emulation rows, three fresh contexts each (first/fully-ready navigation medians):

| Environment | JS | WASM | Ultra |
|---|---:|---:|---:|
| Desktop cold | 30.8 / 46.2 | 37.4 / 37.4 | 366.5 / 366.5 |
| Desktop cached | 10.0 / 13.4 | 39.3 / 39.3 | 343.2 / 343.3 |
| Emulated mobile cold | 269.5 / 436.0 | 591.1 / 591.3 | 1790.9 / 1790.9 |
| Emulated mobile cached | 42.7 / 94.0 | 106.1 / 106.1 | 1482.9 / 1482.9 |

Mobile is 4× CPU slowdown, 50ms latency, 4Mbps; not physical-device testing. Actual Brotli5 page+assets bytes JS52,198 / WASM153,682 / Ultra57,117; all cached no server requests. Every row identical count and perft. Full correctness tests passed, including 300 real games/18,954 plies, 960 Chess960 starts, 1830 castling transitions, ownership, malformed input and mismatched native version. All strict TypeScript configs passed.

Scale (1M repeated admitted 300 games, 63,179,875 plies, all exact endpoints digest130547239): x64 JS9.616s/WASM2.324s (4.14×), 2k WASM2.340s, max chunk7.74ms; ARM JS13.078s/WASM3.258s (4.01×), 2k WASM3.354s max chunk7.53ms. Peak actual process RSS x64 JS159.1MB/WASM154.7MB/2k144.8MB, ARM JS154.4MB/WASM150.2MB/2k139.8MB. Shared cloud independent repeat showed contrary peak RSS ordering; no universal memory superiority claim.

Pure JS remains compelling for first interaction and compact payload, WASM for sustained checked workloads, UltraChess raw borrowed-view list can outperform fresh owned allocations (different ownership contract). No universal fastest-WASM claim. A separate [cloud x64 registry run](../wasm-0.1.0-registry-cloud-x64/README.md) provides independent corroborating actual measurement.
