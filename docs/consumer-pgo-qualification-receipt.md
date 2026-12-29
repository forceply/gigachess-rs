# Optional consumer PGO qualification receipt

**Disposition: successful held-out evidence; CONDITIONAL for a separately qualified application-specific opt-in recipe. Not a default, a crate performance improvement, or a release authorization.**

- Implementation `354e3645594787ccee493573536f675487e1a1e9`; public consumer source `c1e48a94d69cf13ce845af015b51bbe142011088`; locked public dependency SHA256 `3705b0ef3caec506ce77a99cfa67ad92cf1e99c7b241cc0a12a8a27638dd172f`. Published GigaChess0.6.0 retained unchanged in both arms. The fixture-only three Git packages are pinned to CBVault `08fa0cf8f1d7eaada9ae72ccc33d017c790daeac`.
- [Mixed qualification 52449212441](https://github.com/forceply/gigachess-rs/actions/runs/52449212441): 4/4 Linux x64/aarch64 independent allocations, opposite ABBA/BAAB, 16 exact report cases per host (64 total). All 40 per-host export hashes match corresponding arms. No profile mismatch warnings. Same manifest, source, lock and codegen settings except fresh PGO flags; compiler and profile metadata and raw results are artifacts. No private inputs.
- Jan training 4,096, January holdout next25k, February holdout first25k, exact-record disjoint. SHA256 train `953aa17a5c31cc333123d1a1bea930fe920be2a23ecafd5112473f7f1cd42d3c`, Jan `2b9f62d3d270126478bb7830495c3a2985556a4d0b4c7060eeae852cfaaf61a1`, Feb `1754c56d5f7d26a95a8a9537da09634681ec252e17804dfb965d9816845fa801`. Both synthetic training families each 8,192 games/32,768 plies, complete move digest `8e1c43c3eb46d8486b39c54c7a85c95dbfb30d01644d20ed6ce7d5ecce575d25`; distinct complete lines and metadata versus held-out 25k each/50,496 plies, digest `8b1e0c6802c32d83c464a5b8a821bb7b42ddc78dea21f05bf4f0e00416798958`. No held-out fixture or timed driver source changes.

## Observed whole-consumer speedups
Higher is better; range across all four allocations and both held-out public periods where applicable. Not an aggregate chess engine score; keep full raw per-operation data.

| Actual operation | Paired speedup range |
|---|---:|
| PGN combined streaming | 1.137–1.230x |
| PGN resident complete-record decode | 1.147–1.303x |
| PGN indexed complete-record decode | 1.093–1.188x |
| ScidVault complete-record decode | 1.306–1.393x |
| PlyByte Balanced profile build | 1.078–1.109x |
| Balanced canonical write/flush | 1.100–1.166x |
| classic CBVault decode (synthetic) | 1.162–1.210x |
| modern CBVault decode (synthetic) | 1.126–1.220x |
| classic/modern ordinary e4 opening query | 1.175–1.253x / 1.315–1.435x |
| classic prepared e4/root | 1.898–2.135x / 1.732–1.887x |
| modern prepared e4/root | 2.55–3.60x, some x64 repeat controls noisy; ARM 2.55–2.64x stable |

Examples: x64 Jan stream 520.931→423.417ms; ARM February stream473.251→390.824ms; x64 February SCID decode196.186→141.710ms; ARM classic prepared e4 0.380→0.183ms, modern1.157→0.439ms. Binary text +8.2% x64 and +7.2% ARM. Measured median RSS change over individual cases −0.56 to +1.0MiB.

## Limits and adverse lanes
The initial [PGN/SCID/PlyByte-only training](https://github.com/forceply/gigachess-rs/actions/runs/52445267795) achieved PGN1.144–1.196x and SCID1.317–1.464x, but held-out synthetic CBVault case medians .867–.938x, including classic prepared opening .413x. Mixed training specifically recovered these. It still does not justify universal default: x64 February PGN-disk all samples .778x (0.805→1.035ms) and Elo .771x stable controls; some ARM prepared resident root .926–.933x, tiny PlyByte prepared lanes .798–.938x. Windows/macOS, actual private application workloads and cold startup remain unqualified. The synthetic fixtures are not a benchmark of arbitrary real ChessBase data. Keep the unprofiled default and fallback. A consuming app must construct public/authorized representative training per supported platform and independently qualify its final binaries on diverse held-out outputs, memory, latency, and error behavior; no profile reused across source/toolchain/architecture changes. Do not ship the generated profiles.

## Source-runtime experiment separation
The separate packed pawn-admission runtime candidate `6c7bae561d86ba3721e0174ccf63ba091e38e1a8` is **rejected**: [native/oracle52447495045](https://github.com/forceply/gigachess-rs/actions/runs/52447495045) 3/3 correctness with exact 4,308,992-byte full raw-word parity SHA256 `1c0c5a45c0f0766b6f89f4cb97ffa2cf681416707ba07d002cd204214533d587`, but PEXT Kiwipete child application .815x, make/unmake .913x, perft .918–.933x, portable seeded Polyglot observation .902x; [actual drivers52447450074](https://github.com/forceply/gigachess-rs/actions/runs/52447450074) 4/4 exact output but real median .981–1.004x, streaming .996/1.005x and SCID decode .985/.984x. No source-runtime performance candidate selected; preserve correctness-only and strict candidate holds independently.
