## 1. Reproducible recipe
- [ ] Pin public harness, published GigaChess baseline and dependency checksums, toolchain/LLVM, public corpus and exact training/held-out manifests.
- [ ] Implement non-publishing workflow with independent clean non-PGO/PGO builds, profile mismatch rejection and raw artifact receipts.
## 2. Qualification
- [ ] Assert training/evaluation disjointness and full correctness and output identity across both arms; retain explicit cached/full-state responsibilities.
- [ ] Run paired independent x64 and ARM64 controls with diverse held-out public inputs; assess supported Windows/macOS feasibility without waiving unknowns.
- [ ] Quantify per-workflow medians, throughput, p95, RSS, binary text size, adverse/inconclusive outcomes and reproducibility.
## 3. Delivery
- [ ] Document optional consumer recipe, limitations, exact evidence links and no-default/no-profile-distribution policy.
- [ ] Strict OpenSpec validation and independent review; no crate publication or private consumer migration under this change.
