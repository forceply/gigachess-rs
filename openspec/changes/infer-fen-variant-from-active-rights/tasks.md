## 1. Correct active geometry inference
- [x] Reproduce on published baseline and identify exact Board96 variant byte and affected downstream path.
- [x] Infer based on active rights only; explicit variant contracts unchanged.
- [x] Add independent ordinary setup, mirrored inactive king, true Chess960 and explicit variant regression vectors.
- [x] Hosted Linux/x64/ARM/macOS/Windows default/all-feature tests, Rust 1.88 boundary, shared TypeScript exact vectors.
- [x] ScidVault SI3/SI4 synthetic setup admission against pinned upstream candidate; verify nonstandard active geometry still rejected by formats that cannot encode it.
- [x] Record independent disposition; integrate only after exact qualification; no automatic publication.

Qualification and publication: [final exact decision](https://github.com/forceply/gigachess-rs/blob/86070d6a66fb7f8e8c4818e1870e71824e943957/docs/native-certified-replay-070-investigation.md), [release workflow](https://github.com/forceply/gigachess-rs/actions/runs/52541857883), [v0.6.1](https://github.com/forceply/gigachess-rs/releases/tag/v0.6.1). The owner approved the identified timing exceptions explicitly.
