# GigaChess WASM qualification checkpoint, 2026-12-30

> **Subsequent API correction (published 1.4.0):** Historical timing values below remain unchanged. A later independent runtime check established that UltraChess public `moves({raw:true})` returns an owned ordinary JS Array, not a borrowed WASM typed view, and `legalMoveCount()` is available. Older borrowed-view and count N/A labels describe the original interpretation/omission, not the actual API. Public fresh packed lists both own their result but use different numeric representations; the Ultra public Array is faster in that measured cell. The copy into caller-owned typed storage is a separate workflow. See [expanded peer measurements, ownership witness and direct count row](evidence/wasm-0.1.0-expanded-peers-cloud-x64/README.md).

Status: exact final source qualification 9/9 SUCCESS; canonical archive all six platforms verified, owner-authorized npm 0.1.0 published and byte-verified; independent public-registry cloud x64 and hosted x64/ARM remeasurement complete SUCCESS. No package published, no tag, no website or pure JS package changes.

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

Exact e731185bd8c4cc1c8692a0143383c7123633c23b run [52854515938](https://github.com/forceply/gigachess-rs/actions/runs/52854515938) x64/ARM package, native and OpenSpec jobs were all green, including all three strict platform type checks, browser engines and bounded scale. Its x64 archive 7092b6643952aaf4ef9a1ccb9d36d82a758f954868d917e7fa1e8667a8e01206 reproduced in a full clean rebuild; WASM SHA92e9c16b904b569b5bb2f1a7ccb48e618b8b5f631e9b9f6fdef92d221fd93ea6 exactly matched the preceding b4 hosted x64 binary (declaration correction only). Superseded remaining platform jobs were canceled only after source qualification completed; receipts retained.

A final focused adversarial version check established that prior explicit custom WASM initialization could expose the package's static 0.6.1 version while an accidentally different binary reported 0.6.2. A disposable in-memory binary marker mutation (still WebAssembly.validate true) reproduced the acceptance; no disk artifact changed. Native version is now checked after actual instantiation and before setting ready in both Node and browser. Local staged installed Node and actual Vite Chromium test reject this synthetic mismatch and remain uninitialized; valid full 300-game/layout/typed ownership parity and browser perft tests still pass. Existing compiled Rust binary unchanged; this is a version mismatch guard, not a cryptographic signature of an arbitrary caller-provided module. New archive must receive exact final qualification. No further exploratory optimizer changes planned.


## Final immutable candidate (8d5e53bd)

Exact source revision `8d5e53bddfc74bc61619a305d7f6c915d15ae197`, run [52855075731](https://github.com/forceply/gigachess-rs/actions/runs/52855075731). Native, strict OpenSpec, Linux x64 package and independent Linux ARM package all SUCCESS. Downloaded canonical artifact [18283029210](https://github.com/forceply/gigachess-rs/actions/runs/52855075731/artifacts/18283029210): `gigachess-wasm-0.1.0.tgz` 193,940 bytes SHA256 `b5041aa1adfad0e9e10cab03ff2dc5aa49f52bac9b57c2e0232f08253066cde6`, independently verified against identical complete clean rebuild. Inner WASM SHA256 `92e9c16b904b569b5bb2f1a7ccb48e618b8b5f631e9b9f6fdef92d221fd93ea6`. Source manifest private=true; staged archive alone has public access metadata; no publisher credentials or publishing step. Independent ARM artifact 18284271047 retained. This canonical archive is the intended release byte sequence, subject to independent approval; superseded packages are not release candidates.

Actual downloaded canonical consumer receipts (all full parity and mismatch guard) identify exactly that SHA, on Node 24.24.0:

| Platform | Job | Artifact | Status |
|---|---:|---:|---|
| Linux x64 | 163622136651 | 18283029210 | SUCCESS |
| Linux ARM64 | 163623583516 | 18283018479 | SUCCESS |
| Windows x64 | 163623583458 | 18284391160 | SUCCESS |
| Windows ARM64 | 163623583449 | 18283697854 | SUCCESS |
| macOS Intel | 163623583507 | 18283662922 | SUCCESS |
| macOS ARM64 | 163623583466 | pending | queued, runner not assigned at checkpoint |

Exact 300 games/18,954 plies, 960 Chess960 starts, 1,830 castling transitions, 10 key/15 variant/21 Board96/8 Move2 witnesses, transactional malformed-input rejection and safe owned output after growth. All three Vite browser engines passed actual local explicit WASM load, 20 starting moves, perft 197281 and native-version mismatch rejection: Chromium151.0.7922.34, Firefox153.0, WebKit26.5. Three platform-specific strict TypeScript checks pass. Separate disposable local staged-build Node 22.13.0 smoke passed ESM and CommonJS, initialization, exact start FEN and 20 moves; full parity harness uses newer explicit-resource-management syntax, so this is not full minimum-runtime parity qualification.

Final x64 paired 7-repeat warmed medians (ms; same outputs, updated immutable candidate):

| Workload | JS | WASM | UltraChess |
|---|---:|---:|---:|
| Count | 63.51 | 8.34 | N/A |
| Caller-owned lists | 112.87 | 32.51 | 63.64 |
| Allocated lists vs Ultra immediate borrowed view (different ownership) | 173.01 | 92.51 | 44.08 |
| Start perft D4×10 | 19.91 | 3.28 | 5.22 |
| Kiwipete perft D4×10 | 330.65 | 47.43 | 58.39 |
| Checked SAN 300-game replay ×10 | 61.05 | 27.68 | 198.38 |
| Checked Move2→Board96 endpoints | 29.89 | 11.04 per-game / 6.88 batch | N/A |

Node fully-ready cold five-repeat medians JS28.72, WASM8.08, Ultra236.24ms. Hosted browser 36 rows (each cell three contexts): navigation-to-first/fully-ready desktop cold JS18.2/29.1, WASM28.8/28.8, Ultra244.7/244.8; cached JS7.6/10.3, WASM24.3/24.3, Ultra235.2/235.2. Emulated mobile cold JS256.8/419.9, WASM562.6/562.6, Ultra1280/1280.1; cached JS31.8/68.9, WASM80.3/80.3, Ultra982/982.3ms. Actual bundled Brotli5 page+assets 52,198/153,682/57,117 bytes respectively; all cached reloads have zero server requests. Mobile simulation only, no physical-device performance claim. Pure JS has first-use advantages, WASM sustained workload advantages; raw borrowed Ultra views are faster than allocating fresh owned copies.

Separate-process x64 million repeated corpus, exact all endpoints digest 130547239, 63,179,875 plies: JS9.478s engine vs WASM2.275s at 10k chunks (4.17×), peak process RSS161.3/155.0 MB, max chunk112.8/26.6ms. WASM2k chunks2.254s, 144.8MB peak RSS, max6.52ms. The 300 unique games are repeated, not a million distinct games. No universal memory/fastest claim. Raw JSON receipts retained in the run artifacts.

Release HOLD pending macOS ARM runner and independent approval; no merge/tag/npm publication or website change. If runner capacity fails, report exact disposition rather than count it green. Download and independently remeasure the published registry artifact before marketing claims.

### Independent physical macOS ARM64 consumer check

While hosted macOS ARM64 job 163623583466 remained queued without a runner, an authorized physical ARM64 macOS 27.2.1 consumer used existing Node 26.10.0 and an isolated, non-global npm cache. The exact canonical x64 archive `b5041aa1adfad0e9e10cab03ff2dc5aa49f52bac9b57c2e0232f08253066cde6` was transferred and SHA-256 verified before and after fresh npm installation alongside exact published GigaChess JS 0.10.1. Installed WASM SHA `92e9c16b904b569b5bb2f1a7ccb48e618b8b5f631e9b9f6fdef92d221fd93ea6` matched the canonical inner artifact. The unmodified immutable-source test harness and fixtures executed in an isolated temporary directory; actual output:

```json
{"mismatchedCoreRejected":true,"remainedUninitialized":true}
{"nativeVersion":"0.6.1","hashCases":10,"variantCases":15,"boardCases":21,"moveCases":8,"chess960Cases":960,"castles":1830,"realGames":300,"realPlies":18954,"batchGames":300,"checkedInput":true,"ownedOutputAfterGrowth":true}
```

ESM/CJS admission is included in the unchanged test. This is actual physical macOS ARM64 installed-package correctness PASS, not hosted CI, benchmark, browser or old macOS-minimum coverage. Only 6,132 KiB temporary allocation; no builds, global installs, settings or permissions changes. The hosted platform job remains pending independently. Runtime/package source remains frozen and publication not performed.

### Final hosted platform and owner release decision

The exact qualification run 52855075731 completed SUCCESS 9/9. macOS ARM64 job 163623583466, artifact 18284322776, downloaded `archive.json` confirms canonical archive SHA b5041aa1adfad0e9e10cab03ff2dc5aa49f52bac9b57c2e0232f08253066cde6, darwin/arm64 Node v24.24.0. Full identical parity plus version guard passed. Thus all six platform consumers are qualified; the independent physical Mac check is supplementary.

Owner explicitly authorized publishing WASM 0.1.0 and independently rebenchmarking its public npm archive. The one-version release workflow verifies that all nine exact qualification jobs succeeded, the immutable artifact remains available and byte-identical, the source workspace stays private, and the distinct `wasm-v0.1.0` tag points to the exact qualified source. No native Cargo release or rebuild substitution. The workflow is manual-only, owner actor itshak, exact confirmation, existing organization NPM_TOKEN at the isolated publish step. Registry publication and subsequent benchmarking remain unverified until actual workflow receipts.


### Staged npm registry release, awaiting maintainer approval

Manual publish run 52857466028, job 163630292542: exact archive verification and `npm publish` both succeeded (CLI reported `+ gigachess-wasm@0.1.0` at 22:57:30Z), but the independent public archive verification failed because registry version 0.1.0 returns 404. Public packument indicates `0.0.0-stage`, a temporary placeholder awaiting staged release. Per [npm staged publishing](https://docs.npmjs.com/staged-publishing/), the maintainer must approve with 2FA; the temporary placeholder is not the operational package. Do not repeat `npm publish`, reject the stage or bypass proof of presence. A separate manual read-only stage inspection and post-approval public-registry rebenchmark workflow preserves the exact source/hash gates without a repeated publish step.


### Public registry admission completed

Public packument now includes 0.1.0, latest=0.1.0, maintainer itshak. Independent unauthenticated download [registry tarball](https://registry.npmjs.org/gigachess-wasm/-/gigachess-wasm-0.1.0.tgz) verified SHA256 `b5041aa1adfad0e9e10cab03ff2dc5aa49f52bac9b57c2e0232f08253066cde6` and byte-for-byte cmp of the canonical qualification archive. Registry integrity `sha512-cGZbFj1+Bw7TM5hnbm6xGRQuPLsLYg488/jpiNKvQ8n/YfgVudUOtvDLaxiDkiKdNvYP94QXznEEGY5DKmfILw==` independently recomputed; archive 193,940 B, unpackedSize 1,390,164 B, 29 files. No second publish occurred. Queued read-only stage inspection 52857842184 cancelled since no staged approval was still pending. [npm 0.1.0](https://www.npmjs.com/package/gigachess-wasm/v/0.1.0) and [GitHub WASM-specific release](https://github.com/forceply/gigachess-rs/releases/tag/wasm-v0.1.0) available. The GitHub release does not supersede latest native Rust v0.6.1.

Independent public-registry-only rebenchmark [52857971684](https://github.com/forceply/gigachess-rs/actions/runs/52857971684) now active, no credentials or publish step. It downloads exact public registry archive afresh on x64/ARM, verifies hash and integrity, repeats checked parity, strict types, warm/cold, million-corpus endpoint/memory and browser/mobile measures. Do not finalize benchmark claims until its actual results.


### Independent published-package cloud x64 measurements completed

[Raw inputs, machine-readable receipts, SHA256 manifest and full comparison](evidence/wasm-0.1.0-registry-cloud-x64/README.md) are deposited in this repository. Fresh external npm registry download verified exact public archive b5041aa1adfad0e9e10cab03ff2dc5aa49f52bac9b57c2e0232f08253066cde6 and SHA512 registry integrity, exact installed consumers and immutable harness 8d5e53bd. Linux x64 shared cloud Intel Xeon Platinum 8573C, Node24.24.0, Chromium158.0.8127.0; 7 warm / 5 cold Node repeats and 36 Chromium desktop/mobile-emulation rows. All checked parity, three strict TypeScript configurations, mismatch rejection, 1M repeated-300-corpus 63,179,875 plies exact endpoints passed. Published-package comparison confirms substantial warmed advantages in caller-owned lists, perft, checked SAN replay and packed Move2 endpoints; raw Ultra borrowed-view list result is faster than fresh WASM allocation, and pure JS startup/payload advantages remain on browser/mobile. Root README and public site may use these scoped exact-registry results, not a global fastest label. Supplementary hosted registry matrix 52857971684 remains independent and pending.


### Final hosted public registry rebenchmark — PASS

[Run 52857971684](https://github.com/forceply/gigachess-rs/actions/runs/52857971684) completed SUCCESS for both Linux x64 and ARM64 registry jobs (stage inspection intentionally skipped). Actual immutable source harness, public registry archive b5041aa1adfad0e9e10cab03ff2dc5aa49f52bac9b57c2e0232f08253066cde6 and integrity verified, independent full parity/types/guard pass; actual 1M endpoint parity and all Chromium/Firefox/WebKit consumer smoke and 36 Chromium emulated-mobile/browser measurements pass. Downloaded artifacts 18285967497 (x64), 18286365319 (ARM), copied unchanged and per-file checksum verified in [hosted public-registry evidence](evidence/wasm-0.1.0-registry-hosted/README.md). The independent cloud x64 sample and Linux hosted x64/ARM samples all converge on meaningful sustained-workload advantages, with browser initial load, raw borrowed-list and variable resident-memory tradeoffs disclosed. Release completed; no native crate changes.


## Expanded standard-chess WASM public-package comparison

The independent supplementary [raw published-package cloud x64 experiment](evidence/wasm-0.1.0-expanded-peers-cloud-x64/README.md) added GPL-3.0 ffish 0.7.10 (externally invoked black-box only) and MIT ChessDown WASM 0.2.0, plus exact ownership/count correction for UltraChess 1.4.0. The original canonical release and hosted raw data remain unchanged. Actual 300-game /18,954-ply SAN and FEN parity for both new peers, all 256 legal-list witnesses matched. Seven-repeat paired medians on shared Linux x64 Node24.24.0: direct count 14.13/33.53/579.70ms Giga/Ultra/ffish, same-value canonical owned UCI arrays 67.91/136.20/257.79ms. Direct native perft versus ChessDown also matched exact counts. No direct native ffish perft or equivalent ChessDown count-only/SAN-input play; richer snapshot timing is separate. Ultra public fresh-owned Array is faster than the GigaChess fresh-owned Uint16Array packed-list result on this sample (66.76 vs151.09ms); actual caller-supplied typed destination timings Giga48.71/Ultra89.98ms. See full comparative results, raw checksummed data, documented discovery/exclusions and public evidence admission. No universal fastest claim, and no runtime source/tag/release change.
