# ADR-008: Optional native WebAssembly package

Status: proposed.

The JavaScript package remains pure JS/TS and an independent default; WASM is a first-party optional, explicitly initialized choice. Native Rust crate source is the single engine for the WASM package, with no mirrored algorithm or runtime mutation to support the wrapper. Keep boundary data canonical Board96/Move2, actual platform identity, two independent hash contracts, native null rules and checked replay. Do not trade correctness for throughput. Caller-owned outputs and explicit ownership are preferable to a public borrowed WASM memory view. Probe evidence suggests a fixed scratch list plus synchronous copy and bulk replay materially improve the boundary economics. Mobile uncached payload and initialization can still favor pure JS. Separate WASM comparisons, disclose all cells, and repeat published-artifact measurements before marketing. No automatic migration of library consumers or release authorization implied.
