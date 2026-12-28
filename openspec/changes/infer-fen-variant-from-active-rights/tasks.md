## 1. Correct active geometry inference
- [x] Reproduce on published baseline and identify exact Board96 variant byte and affected downstream path.
- [x] Infer based on active rights only; explicit variant contracts unchanged.
- [x] Add independent ordinary setup, mirrored inactive king, true Chess960 and explicit variant regression vectors.
- [ ] Hosted Linux/x64/ARM/macOS/Windows default/all-feature tests, Rust 1.88 boundary, shared TypeScript exact vectors.
- [ ] ScidVault SI3/SI4 synthetic setup admission against pinned upstream candidate; verify nonstandard active geometry still rejected by formats that cannot encode it.
- [ ] Record independent disposition; integrate only after exact qualification; no automatic publication.
