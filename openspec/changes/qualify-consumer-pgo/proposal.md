# Qualify optional profile-guided optimization for native consumers

## Why
The library runtime must remain portable and correct, but whole-application optimization can exploit real workload distributions and link-time context unavailable to a generic crate. A public held-out driver experiment ([52415406549](https://github.com/forceply/gigachess-rs/actions/runs/52415406549), `73155bd30797c3e0054f1ef493ad2dbadf5e15ab`) measured identical source and outputs on x64/ARM64: PGN streaming 1.149/1.212x, disk-query median 1.265/1.259x, SCID decode 1.394/1.440x, Balanced import 1.084/1.093x, canonical write 1.097/1.179x. There were adverse individual lanes; these are application-build results, not crate-only gains.

## What changes
- Document optional native consumer PGO using Rust's supported profile generation/use, exact pinned LLVM tools, clean separate target directories, profile merge and deterministic training manifest.
- Add a reproducible non-publishing public benchmark workflow with baseline, PGO and repeated controls, held-out corpora, architecture and profile mismatch rejection, exact output/correctness and all affected developer workflows.
- Report native complete-state versus logical projection separately, workload throughput/p95/RSS and binary size. Archive raw results, provenance and limitations.

## Scope
No crate runtime changes, no PGO default, no mandatory build dependencies, no private corpus/app integration, no package release or new performance marketing claims. Consumers decide how to build and distribute their final binaries. Profile portability across compilers, architectures and dependency revisions is not assumed. This complements, not bypasses, existing native runtime qualification.
