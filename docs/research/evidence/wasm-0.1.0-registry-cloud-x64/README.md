# Independent post-publication registry benchmark — GigaChess WASM 0.1.0

> **Subsequent API correction (published 1.4.0):** Historical timing values below remain unchanged. A later independent runtime check established that UltraChess public `moves({raw:true})` returns an owned ordinary JS Array, not a borrowed WASM typed view, and `legalMoveCount()` is available. Older borrowed-view and count N/A labels describe the original interpretation/omission, not the actual API. Public fresh packed lists both own their result but use different numeric representations; the Ultra public Array is faster in that measured cell. The copy into caller-owned typed storage is a separate workflow. See [expanded peer measurements, ownership witness and direct count row](../wasm-0.1.0-expanded-peers-cloud-x64/README.md).

This is a fresh public-registry download and installed consumer, not a prepublication tarball or source build. Exact SHA-256 `b5041aa1adfad0e9e10cab03ff2dc5aa49f52bac9b57c2e0232f08253066cde6`, verified against independently calculated npm SHA-512 integrity. No build or package publication was performed during the measurement. See `manifest.json` for pinned immutable harness, runtime, peer versions, environment and individual receipt hashes. `sha256sum -c SHA256SUMS` verifies the original machine-readable receipts.

Shared cloud Linux x64 (Intel Xeon Platinum 8573C), Node 24.24.0, Chromium 158.0.8127.0. Actual variation in shared cloud timing is visible in seven raw repeats; the following are medians, not universal platform claims. GigaChess JS 0.10.1 and UltraChess 1.4.0 are exact npm peers. The browser mobile case is 4× CPU slowdown / 50ms latency / 4Mbps emulation, not an actual phone.

| Warm workload (ms; lower is better) | Pure JS | WASM | UltraChess |
|---|---:|---:|---:|
| Count 256×1000 | 140.62 | 20.56 | N/A |
| Caller-owned list 256×1000 | 232.96 | 66.76 | 124.63 |
| Allocated list vs borrowed raw view (different ownership) | 346.44 | 178.47 | 79.37 |
| Start perft D4×10 | 41.34 | 6.39 | 10.48 |
| Kiwipete perft D4×10 | 659.95 | 86.57 | 107.41 |
| Checked SAN, real 300 games ×10 normalized FEN | 131.86 | 55.69 | 385.01 |
| Checked Move2→Board96, real 300 games ×10 | 63.32 | 27.18 per-game / 14.00 batch | N/A |

UltraChess borrowed raw lists are intentionally shown separately from owned results; they solve a different ownership contract. Five uncapturable EP endpoint differences are legally equivalent after normalization and all 300 games remain in the comparison. UltraChess does not offer equivalent count-only or Board96 API in the harness, hence N/A.

Node cold fully-ready 5-repeat medians JS 59.63ms, WASM 23.03ms, UltraChess 457.70ms. Browser navigation first/fully-ready medians (3 fresh contexts per cell; all 36 checked):

| Environment | Pure JS | WASM | UltraChess |
|---|---:|---:|---:|
| Desktop cold | 50.9 / 84.1 | 71.6 / 71.7 | 603.3 / 603.3 |
| Desktop cached | 27.8 / 34.5 | 93.5 / 93.6 | 386.7 / 386.9 |
| Emulated mobile cold | 407.4 / 588.8 | 695.3 / 695.3 | 2453.6 / 2454.8 |
| Emulated mobile cached | 120.2 / 214.0 | 354.9 / 354.9 | 2163.0 / 2163.2 |

Actual Brotli5 page+assets bytes 52,198 / 153,682 / 57,117 respectively; cached zero server requests. All rows exact count and perft 197281. Light first interaction on browser/mobile favors pure JS; repeated workloads can favor WASM substantially.

1M repeated admitted 300-game corpus (not 1M unique games), 63,179,875 checked plies with every endpoint byte-identical, digest 130547239. 10k game chunks JS19.630s vs WASM4.950s (3.97×); 2k WASM4.405s, max batch 27.8ms. Peak process RSS JS104.9MB/WASM135.1MB/2k127.4MB (no universal memory advantage). Scale raw timing/memory receipts are retained separately.

Full immutable 300-game correctness, 960 Chess960 starts/1830 castling, key/variant/wire fixtures, owned-output-after-growth, checked malformed input, native-version rejection and all three strict TypeScript configs succeeded. Actual Chromium Vite consumer native-version rejection and explicit local WASM asset request passed. Hosted independent x64/ARM registry matrix remains separate: [52857971684](https://github.com/forceply/gigachess-rs/actions/runs/52857971684). No global performance ranking or physical-mobile claim.
