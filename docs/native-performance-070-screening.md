# Independent native performance screens — second checkpoint

**HOLD**. These are individual experiments, not a release candidate approval. Published 0.6 runtime remains unchanged; no downstream dependency, release or tag changes. See accompanying baseline calibration. Nominal ratio >1 is faster against published GigaChess 0.6, not a cross-CPU claim. Raw benchmark artifacts contain ordered rows and A/A2/B/B repeats. Reject any material adverse guard rather than averaging it away.

## Selected scope for provisional combined qualification

- Corrective variant inference based on active castling rights only (`cc736fb8`, fixture alignment `11428675`).
- Owner MIT strict SAN grammar/resolution and fused public API transfer from exact PgnVault 0.4 production source `edce31c7878017239302be41d02a2b9857d62b5e` (`3ec82922`); distinct tolerant legacy API, no PGN document policy, no dependency cycle. Plain transfer only, not the alternate role-hinted fused experiments.
- Direct FEN ASCII to interleaved Polyglot row, role/color decode without per-piece divide/modulo (`8dbdf1a4`, `ffd054a1`); meaningful FEN wins but two adverse guards need composition retest.

Provisional combined branch `2cf71332`, [matrix 52405357347](https://github.com/forceply/gigachess-rs/actions/runs/52405357347), [PgnVault 100K consumer 52405357419](https://github.com/forceply/gigachess-rs/actions/runs/52405357419). Both OpenSpec changes strict VALID and fresh standalone 1.88 library check passed. No known rejected broad native kernels included.

## Independent screens (not selected unconditionally)

| Experiment / run | Real target outcome | Reason not to unconditionally admit |
|---|---|---|
| [Dynamic runtime-side full-cache layout 52401878545](https://github.com/forceply/gigachess-rs/actions/runs/52401878545), portable profile [52402167015](https://github.com/forceply/gigachess-rs/actions/runs/52402167015) | Real trusted replay around 1.01× native/ARM | Seeded trusted 0.922× ARM, 0.897× x64, 0.837× PEXT; ARM apply_children 0.811–0.890×, make/unmake ~0.90×. Reject. |
| [Binary role-plane lookup 52403302463](https://github.com/forceply/gigachess-rs/actions/runs/52403302463) | Real trusted 1.145× x64 native, 1.123× ARM, 1.039× PEXT | ARM make/unmake 0.736–0.842×; x64 apply children down to 0.853×; PEXT apply down to 0.854× and observed seeded replay 0.849×. Reject. |
| [SAN render + tolerant parse 52402461281](https://github.com/forceply/gigachess-rs/actions/runs/52402461281) | Real render 1.011× x64, 1.017× PEXT, 1.020× ARM; seeded 1.042× / 1.022× / 1.063× | x64 native fixed FEN parse 0.886–0.930×; ARM seeded trusted replay 0.942×; PEXT seeded SAN parse 0.941×. Reject combined. |
| [SAN render-only 52403858405](https://github.com/forceply/gigachess-rs/actions/runs/52403858405) | Real render 0.963× x64, 0.980× PEXT, 1.030× ARM; seeded ARM 1.083× | PEXT fixed SAN promotion 0.913×, start 0.937×, tactical 0.941×; ARM seeded trusted 0.955×. Reject. |
| [FEN direct row corrected corpus 52403755768](https://github.com/forceply/gigachess-rs/actions/runs/52403755768) | Real explicit Standard parsing 1.037× portable, 1.043× native, 1.056× PEXT, 1.062× ARM; plain fixed FEN up to 1.239× portable, 1.181× PEXT, 1.124× ARM | Native x64 SAN render endgame 0.940×; PEXT tactical FEN write 0.939×; require combined and independent confirmation, no waiver. |
| [Checked hashless fused legality 52404150745](https://github.com/forceply/gigachess-rs/actions/runs/52404150745) | Real hashless checked replay 1.062× native, 1.075× portable, 1.072× PEXT, 1.075× ARM; seeded 1.220× / 1.197× / 1.075× / 1.122× | Native x64 apply-middle 0.806× and portable trusted real 0.836×; cannot admit regardless of targeted gain. Narrow same checked algorithm / single mover decode [52405264341](https://github.com/forceply/gigachess-rs/actions/runs/52405264341) pending. Actual exact native consumer stack 100K synthetic and Lichess [52404373255](https://github.com/forceply/gigachess-rs/actions/runs/52404373255) pending on fused hypothesis. |

The portable replay profile completed in Callgrind because hardware perf counters were unavailable. 317,230,186 total instructions, including corpus preparation and correctness validation; actual trusted hot replay function 215,855,118 instructions (68.04% inclusive over 81 corpus passes, approximately 140 instructions/ply); generic exceptional move helper total about 3.3% of all instructions. This points at already-inlined ordinary transition hot cost rather than an exceptional function or parser rewrite. Timing conclusions use uninstrumented runs, not Callgrind timing.

## Current latest peer and architecture

[Current separately pinned Shakmaty 0.31 control 52401960044](https://github.com/forceply/gigachess-rs/actions/runs/52401960044) both completed: Intel Xeon 6973P-C native 85/89 nominal leads, ARM Neoverse-N2 80/89. Native trusted real replay ratios 0.483× and 0.435× against Shakmaty; x64 checked real 0.962×; ARM mixed4096 snapshot batch 0.843× Ferrum. Different maintained state is a material scope distinction. Previously verified matched-output Polyglot + checkers each ply lane leads 2.15–4.93× on real games against Shakmaty0.30. Do not pool cross-version or cross-hardware results and do not claim universal superiority.

## Strict SAN ownership consumer proof and rejected alternatives

Verified 100,000 public Lichess games, 6,717,385 plies, 0 errors/diagnostics, fingerprint 14859471912084667124, semantic digest 8111488830692278024. All strict/legal/compact comparisons preserve these authorized real corpus identities. Candidate consumer source replacement in scratch only, all libraries still on published registry pins.

| Transfer / run | x64 legal/compact median latency ratios vs old | ARM legal/compact median ratios vs old |
|---|---:|---:|
| [Plain owner MIT SAN transfer 52400564970](https://github.com/forceply/gigachess-rs/actions/runs/52400564970) | 1.0265 / 0.9976 | 1.0132 / 1.0096 |
| [Corrected role-hinted fused 52402118916](https://github.com/forceply/gigachess-rs/actions/runs/52402118916) | 0.9923 / 1.0218 | 1.0203 / 1.0037 |
| [True hash-free known mover strict 52403183059](https://github.com/forceply/gigachess-rs/actions/runs/52403183059) | 0.9851 / 0.9932 | 1.0390 / 1.0237 |

The first role-hinted candidate [52401429886](https://github.com/forceply/gigachess-rs/actions/runs/52401429886) **failed** strict rollback on Hash because existing hinted hashless transition may update partial hash while the fast lane must preserve previous cached values. Corrected independently and passed non-mac full suites. Later true hash-free known-mover variant also passes non-mac correctness but ARM legal and compact regressions 3.9%/2.4% vs old, reject as strict selection. Plain transfer provisionally keeps architecture benefit without modifying shared make kernel; no speedup marketing until combined exact proof. Unavailability or cancellation of hosted macOS jobs is not a correctness pass.

## Separate genuine FEN bug and downstream proof

The first FEN benchmark setup [52402632104](https://github.com/forceply/gigachess-rs/actions/runs/52402632104) failed on **published baseline before candidate timing**. All dedicated FEN/Board96/boundary tests had passed. Raw failure artifact portable 18095402549 compares two 96-byte arrays, sole difference offset 78 (variant): observed implicit parse 1, actual Standard replay 0. Exact FEN:

`rnbqkb1r/ppppp1pp/3n1p2/8/1QP5/5P2/PP1PP1PP/RNBK1BNR b kq - 6 5`

White king d1 has no active rights; Black e8 with a8/h8 rooks and standard `kq`. Existing plain parser inferred Chess960 from either king despite only Black rights active. Current ScidVault SI3/SI4 plain parser rejects inferred Chess960 as unsupported. **Correction**: infer variant solely from active right's actual king/rook geometry. An inactive side's displaced king carries no evidence. Explicit authoritative FEN variant still supports standard-compatible/castling-free Chess960. No wire/repetition/Polyglot changes. The benchmark now uses explicit known Standard on both revisions for corpus; fixed plain parse remains separate.

- Exact shared TypeScript fixture `fd014bbb` copied byte-for-byte into Rust `11428675` (SHA256 e9c8e9582b6d8854ba1cbad546de342931624f6c94bb4d758616a6ca168c1d64). Fresh external Rust 1.88 consumer: 15/15 explicit/implicit rows, Board96 identity, keys, legal move lists and perft2 pass. Rust strict OpenSpec `infer-fen-variant-from-active-rights` VALID. Full hosted workflow [52404984687](https://github.com/forceply/gigachess-rs/actions/runs/52404984687) Linux x64 / ARM64 / macOS complete green, Windows pending at this checkpoint.
- [Exact ScidVault downstream proof 52404841501](https://github.com/forceply/gigachess-rs/actions/runs/52404841501) PASS. A valid Standard SI4 setup generated once using explicit typed start; published GigaChess 0.6 + same pinned ScidVault 0.3 reports `Unsupported("SCID variant")`; candidate rereads same exact file bytes with exact 96-byte start state and exact move word. Three file SHA256s unchanged through both reads:
  - SG4 `26e4ac4ee612c858d76517cfaacd5149d5b36bdc825e2e0f1ce6059a3c8f5327`
  - SI4 `08eb618b297e13e08e9272729ea55a3f866ae0a8023680758eee176d17719ef7`
  - SN4 `14c93bd763e3c9437efcdb5b80d405d010d37436192d3b93cdefe863c7dae70e`
- Actual consumer use: ChessDB, CBVault start and PgnVault tagged FEN call explicit variant; ScidVault SI5 explicit variant but SI3/SI4 plain fallback; CBVault CTG plain parser. This is shared upstream correction, not downstream workaround.

## Remaining work

Provisional combined source must not be merged or published while guard regressions unresolved; all-driver 100K and consumer parity in progress, 1M and best new exact candidate full matrix not yet completed. MacOS runner allocation did not finish several initial exploratory runs. No user-private database, benchmark or source content uploaded.
