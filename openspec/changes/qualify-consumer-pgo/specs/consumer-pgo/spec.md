## ADDED Requirements

### Requirement: Optional reproducible consumer PGO
A consumer build guidance and benchmark workflow SHALL preserve the default portable unprofiled crate behavior. PGO SHALL be optional, toolchain/architecture/source-specific, and reproducible using public training inputs, exact dependency identity and separate clean build targets.

#### Scenario: Incompatible or missing profile
- **WHEN** the consumer's compiler, target, source, dependencies or expected profile identity cannot be verified
- **THEN** the profiled qualification SHALL fail closed and the supported unprofiled build SHALL remain available
- **AND** no generated profile SHALL be committed or distributed as a universal crate requirement.

### Requirement: Held-out equivalent-output qualification
The profiled and unprofiled consumer binaries SHALL be compared using identical public source, pinned dependencies, compiler, target and non-PGO options; only the PGO treatment SHALL change. Held-out evaluation SHALL be disjoint from training, with exact observable result, error, cache, Board96 and moves2 parity before any timing conclusion.

#### Scenario: Real driver measurement
- **WHEN** performance is evaluated on representative real and synthetic workloads
- **THEN** independent repeated pairs SHALL record throughput, latency including p95, RSS, binary size, controls and raw evidence
- **AND** adverse, incomparable, noisy and missing cells SHALL be disclosed without silently relaxing correctness or release policy.

### Requirement: Accurate scope of application gains
Published documentation SHALL distinguish whole-consumer build gains from runtime source-crate improvements and SHALL not enable PGO by default or alter runtime source or dependent applications through this change.

#### Scenario: Consumer chooses a profiled distribution
- **WHEN** an application wishes to adopt the optional recipe
- **THEN** it SHALL separately qualify its real supported platform and release builds and retain an unprofiled fallback
- **AND** no private training corpus, application source or profile SHALL be shared by this public qualification.
