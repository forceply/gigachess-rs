# GigaChess WASM source admission and third-party notices

Original binding and native GigaChess code MIT. Native engine is the same GigaChess crate 0.6.1, no copied/reimplemented chess algorithms; its original notices are included in licenses/GigaChess-THIRD_PARTY_NOTICES.md and licenses/UltraChess-MIT.txt. Source identity 51922bc493b5fd4e86f9aaffc7c36eb95eba0759; registry checksum 5f9ff3718e0c56f3d515cf0902da08e223bf465470cbab7373160b65adad9e7f. Binding depends on repository-local exact native core, base main runtime tree equals published release.

Pinned wasm-bindgen 0.2.131 (MIT OR Apache-2.0, choosing MIT; generated glue and linked runtime), arrayvec 0.7.9, cfg-if 1.0.5, wasm-bindgen-shared 0.2.131 (all MIT OR Apache-2.0, choosing MIT), unicode-ident 1.0.27 ((MIT OR Apache-2.0) AND Unicode-3.0; choose MIT and include Unicode notice). Exact Cargo.lock and source license texts are present. Build/proc-macro dependencies also covered by selected MIT license copies for wasm-bindgen-macro, wasm-bindgen-macro-support, bumpalo, quote, proc-macro2, syn, rustversion. No GPL code or third-party JavaScript runtime dependencies.

Compiler toolchain and wasm-bindgen CLI are development tools, not embedded as executable dependencies. Comparison packages are test-only, not runtime dependencies. Package remains private pending independent governance.
