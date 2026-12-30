# GigaChess WASM qualification checkpoint, 2026-12-30

Status: initial source qualification green; final canonical artifact and independent release decision pending. No package published, no tag, no website or pure JS package changes.

## Foundation

Feature branch `feat/gigachess-wasm-package` starts from main b48fc811dc0a1299355551ddf83f423a17770744. Native runtime `src/`, build.rs, root Cargo.toml and Cargo.lock equal released native source 51922bc493b5fd4e86f9aaffc7c36eb95eba0759 (published gigachess 0.6.1 crate checksum 5f9ff3718e0c56f3d515cf0902da08e223bf465470cbab7373160b65adad9e7f). New standalone binding only, exact wasm-bindgen 0.2.131 and admitted permissive notices, portable Fancy Magic backend.

Bounded private prototype established the direct native approach, safe reusable output buffer and batch boundary economics. The production binding uses explicit checked Standard/Chess960 identity, native null move semantics, bounded variable-offset replay, both position hash contracts, transactional failures, caller-owned copies and no raw memory API. One universal WASM asset; no import-side initialization; Node/Browser conditional exports and strict TypeScript consumers.

## Initial actual hosted results

Exact 1e464a4770973779588983757c17b96cdfb3c849, run [52851889275](https://github.com/forceply/gigachess-rs/actions/runs/52851889275): four jobs SUCCESS (native all/default tests, strict OpenSpec, x64 package and ARM independent package). Both package jobs used fresh installed archives, strict binding Clippy and format. Existing native source has two Rust 1.101 warnings (board.rs unused assignment and unused argument); no native changes were introduced to hide them.

Both: 10 golden Polyglot/FIDE cases, 15 explicit variant cases, 21 Board96 transition witnesses, 8 Move2 vectors, all 960 starts plus 1,830 legal Chess960 castling transitions. All 300 real public admitted games, 18,954 checked plies had exact per-ply GigaChess JS/WASM Board96, both keys, SAN, legal lists and all 300 variable-length output endpoints. Transactional malformed input/null tests and owned buffer across memory growth passed. Five UltraChess endpoint discrepancies were only uncapturable EP FEN notation; normalized legal-equivalent positions preserve all 300 in timed comparison. UltraChess has no Board96 or Chess960 API; N/A rather than exclude equivalent workloads selectively.

Paired seven-repeat warmed medians, milliseconds, exact checked outputs. Published peers GigaChess JS 0.10.1 and UltraChess 1.4.0.

| Workload | x64 JS | x64 WASM | x64 Ultra | ARM JS | ARM WASM | ARM Ultra |
|---|---:|---:|---:|---:|---:|---:|
| count, 256×1000 | 108.54 | 12.48 | N/A | 105.32 | 23.34 | N/A |
| caller-owned lists, 256×1000 | 160.48 | 57.80 | 113.61 | 150.70 | 93.98 | 132.42 |
| allocated lists vs immediate raw Ultra view (different ownership) | 236.05 | 130.44 | 76.63 | 242.49 | 181.56 | 112.26 |
| startpos perft D4×10 | 34.29 | 4.95 | 8.09 | 30.35 | 7.58 | 14.70 |
| Kiwipete perft D4×10 | 521.16 | 65.29 | 89.29 | 459.83 | 107.31 | 158.55 |
| 300 checked real SAN+normalized FEN×10 | 89.27 | 39.15 | 240.93 | 86.04 | 44.53 | 280.61 |
| full checked Move2 300×10, Board96 endpoint | 40.36 | 9.56 batch | N/A | 41.92 | 10.24 batch | N/A |

x64 Vite installed-consumer browser Chromium 151, Firefox 153, WebKit 26.5 all PASS actual one local WASM request after explicit init, no fetch before initialization, exact perft 197281 and checked consumer behavior. Not a physical mobile device claim.

## Canonical artifact distinction

Downloaded both initial hosted artifacts, independently checked inner SHA256s. x64 archive 8898705fbef623b9992c0cdedc20567354b23b7948b921656abc8971d4e5b650; ARM archive 7ad07677facc17573eb207fa3a09f1f4a445c8058a74c8edd13f18708dbe1ab8. Only WASM differed, same 1,330,611 byte length but 1,915 differing bytes in code/data/name sections; types/imports/exports/table/features/producers equal. Thus they qualify same source, not the same archive. The final nonpublishing pipeline normalizes source paths, requires clean x64 rebuild checksum equality, and tests that exact canonical x64 archive on ARM Linux, macOS Intel/ARM and Windows x64/ARM. The independent ARM build is retained as portability evidence, not substituted for the exact publishable bytes. Source workspace remains private; explicit release-candidate staging only omits private in isolated metadata; no token, publish command or registry workflow in qualification.

## Additional independent local evidence

Normalized-path cloud candidate checked production browser Vite bundled cold/cached startup, three fresh contexts per cell (36 measurements). X86 Linux headless Chromium158; mobile simulation 4× CPU, 50ms latency, 4Mbps. First usable position / fully warmed median ms: desktop uncached JS20.1/55.5, WASM63.7/63.8, Ultra733.5/733.7; desktop cached JS7/15.3, WASM83/83, Ultra521.5/521.9; mobile simulation cold JS155.7/348.1, WASM511.3/511.4, Ultra2408.4/2408.5; mobile cached JS38/175.3, WASM229.7/229.7, Ultra2081.4/2082.5. Bundled page+assets Brotli5 transfer JS52,197 B, WASM153,620 B, Ultra57,116 B; repeat requests zero server-side. All move count20 and perft197281. Pure JS retains first-interaction advantage, no universal WASM startup claim.

Bounded one million games (300 unique admitted real corpus repeated, not a million distinct games), 63,179,875 checked plies, exact every Board96 endpoint, digest130547239. Independent JS reference fixture prepared in separate process; SHA b4394812559e279e7a1807504229c7a47d996519024e019c405f23cbb5f15db9. Local normalized WASM 10k game chunks 4.423s vs JS19.494s (4.41×), peak whole-process RSS135 vs103 MB. WASM2k chunks 4.708s, max batch21.3ms vs60.4ms and peak128MB. No memory-superiority claim; asynchronous worker and bounded batches recommended.

Binaryen134 -O3/-Oz trial on disposable copies rejected: raw reduced ~6%, compressed transfer essentially unchanged or worse (Brotli124,972→124,781/125,397), repeated warm cells flat or regressed. Retain simple rustc + wasm-bindgen, no added optimizer dependency.

Final release remains HOLD until exact canonical archive cross-platform and browser/scale receipts reviewed, owner approves publication, and published npm archive is independently downloaded and remeasured. Do not use these data as a global fastest-WASM claim or alter the website yet.

## Canonical staging and TypeScript adversarial follow-up

Exact b4d97415e99d81687f2208e8d2995b0305e4a970 run [52853804017](https://github.com/forceply/gigachess-rs/actions/runs/52853804017) x64/ARM package, native and OpenSpec jobs completed green. Downloaded x64 archive SHA256 490a28aa49165d322b5f6460bc798b2a3411de4d34dcaa2a0be9e52492401f04 matched full clean rebuild; WASM SHA92e9c16b904b569b5bb2f1a7ccb48e618b8b5f631e9b9f6fdef92d221fd93ea6. Staged metadata contains no private flag and publishConfig.access public; source manifest remains private. All 36 actual hosted Vite browser benchmark measurements passed. Desktop uncached first/ready JS12.3/29.2, WASM16.9/17.0, Ultra425.9/426.0ms; cached JS3/7.4, WASM24/24.1, Ultra406.5. Emulated mobile cold JS133.9/303.9, WASM441.2, Ultra2045.2; cached JS13.1/77.6, WASM84, Ultra1803.9ms. Exact same transfer payloads and cache-zero requests as local. All warm counts/perft exact.

Hosted x64 one-million repeated corpus (63,179,875 checked plies, all endpoints byte-identical) WASM 10k 3.105s engine vs JS12.662s, peak process RSS156/160 MB, max batch37/153ms; WASM 2k 3.101s, peak145MB, max batch10.8ms. ARM independent rebuild WASM10k1.959s versus JS8.598s, peak150/157MB, max chunk20.9/98.2ms; 2k1.951s, peak141MB, max4.6ms. These host observations are not universal RSS claims.

Adversarial Node-only TypeScript config with no DOM lib found a genuine declaration defect: shared declarations referenced BufferSource and the WebAssembly namespace unavailable in that configuration. Fixed by common declarations independent of DOM, browser declarations with DOM types, and Node declaration accepting standard byte types plus a conditional Module type only if the consumer declares the global. Actual local installed staged package passed NodeNext without DOM, Node with DOM Module input, browser Bundler custom condition (cannot import Node sync init), and full parity. Local binary unchanged by this type-only fix; archive bytes changed. Earlier staged archive is superseded and must never publish; final exact archive requires cross-platform checks, independent approval and separate registry execution.

## Native-version admission follow-up

Exact e731185bd8c4cc1c8692a0143383c7123633c23b run [52854515938](https://github.com/AllAloud/gigachess-rs/actions/runs/52854515938) x64/ARM package, native and OpenSpec jobs were all green, including all three strict platform type checks, browser engines and bounded scale. Its x64 archive 7092b6643952aaf4ef9a1ccb9d36d82a758f954868d917e7fa1e8667a8e01206 reproduced in a full clean rebuild; WASM SHA92e9c16b904b569b5bb2f1a7ccb48e618b8b5f631e9b9f6fdef92d221fd93ea6 exactly matched the preceding b4 hosted x64 binary (declaration correction only). Superseded remaining platform jobs were canceled only after source qualification completed; receipts retained.

A final focused adversarial version check established that prior explicit custom WASM initialization could expose the package's static 0.6.1 version while an accidentally different binary reported 0.6.2. A disposable in-memory binary marker mutation (still WebAssembly.validate true) reproduced the acceptance; no disk artifact changed. Native version is now checked after actual instantiation and before setting ready in both Node and browser. Local staged installed Node and actual Vite Chromium test reject this synthetic mismatch and remain uninitialized; valid full 300-game/layout/typed ownership parity and browser perft tests still pass. Existing compiled Rust binary unchanged; this is a version mismatch guard, not a cryptographic signature of an arbitrary caller-provided module. New archive must receive exact final qualification. No further exploratory optimizer changes planned.
