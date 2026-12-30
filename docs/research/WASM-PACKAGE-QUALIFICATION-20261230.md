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
