# Introduce first-party GigaChess WebAssembly package

## Why

The optional Rust-based WebAssembly backend can accelerate repeated chess workloads while retaining the same Board96/Move2 and rules engine. A bounded private pilot against GigaChess JS 0.10.1 and UltraChess 1.4.0 showed substantial warm speedups, but bigger payload and mixed first-interaction results. It must not replace the pure JS default or justify a universal fastest claim.

## What Changes

- Add standalone `bindings/wasm` binding crate targeting wasm32-unknown-unknown, built from this repository's exact native core without duplicating chess algorithms.
- Ship optional `gigachess-wasm` npm package (MIT), typed JS/TS API, explicit Browser/Node initialization, one WASM asset, ESM/CJS resolution, ownership-safe reusable buffers, checked transactional batch replay.
- Qualify correctness, dependency provenance, cold/warm/browser/CPU/memory and exact packaged consumer performance; require independent release review and owner authorization before publication.
- Re-run the actual downloaded npm package after publication before any performance marketing.

## Impact

New opt-in package; no Rust engine API, default features, published crate packaging or pure-TypeScript implementation changes. Website and registry remain untouched until coordinated independent release approval.
