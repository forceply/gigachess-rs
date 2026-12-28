## ADDED Requirements

### Requirement: Comparable released-baseline and peer qualification
The native rules engine SHALL qualify candidate changes against the exact published GigaChess baseline and current pinned competitor implementations on equivalent operations, with correctness and explicit cache/output semantics preceding timing. Claim counts MUST retain adverse, inconclusive and unavailable cells separately. Restricted-source peers SHALL be benchmark/test oracles only.

#### Scenario: Compare replay with different output obligations
- **WHEN** two implementations maintain different position state, hash, checkers, legality or observation obligations
- **THEN** the benchmark SHALL distinguish native outputs from identical-output controls and separate logical projection, full-state replay, checked admission and full suffix validation
- **AND** no incomparable result SHALL be used for a strict peer superiority claim.

#### Scenario: Runner uncertainty
- **WHEN** same-binary or same-source controls do not establish a sufficiently narrow noise floor on a measured platform
- **THEN** small differences SHALL remain unresolved, raw evidence and interval SHALL be retained, and no release gate SHALL be silently waived.

### Requirement: Native shared chess admission without duplicate downstream rules
A shared strict SAN resolution and checked transition boundary SHALL preserve observable legality, ambiguity, capture, suffix, rollback, cache and position contracts. PGN document framing and policy SHALL remain outside GigaChess. Correctness, Board96 v1 and moves2 identity SHALL not be traded for performance.

#### Scenario: Upgrade a downstream PGN consumer
- **WHEN** PgnVault adopts a new shared SAN or replay primitive
- **THEN** its exact strict and tolerated inputs, errors, full branch semantics and emitted record outputs SHALL remain qualified against the prior released implementation
- **AND** no workaround duplicate chess-rule implementation or dependency cycle SHALL be introduced.

### Requirement: Hot workload impact and cross-platform performance
Performance candidates SHALL be selected from measured high-impact consumer and native workloads, with exact state and result parity and no new unapproved runtime dependencies or MSRV increase. Portable/native features SHALL be tested separately, including declared hardware requirements and actual CPU type.

#### Scenario: CPU-specific slider or replay optimization
- **WHEN** a candidate changes a backend, private workspace or compiler specialization
- **THEN** Magic, PEXT and supported ARM paths SHALL independently match exhaustive correctness and paired baseline measurements
- **AND** a missing or adverse hardware cell SHALL be explicitly recorded before acceptance.

#### Scenario: Qualify candidate with current consumers
- **WHEN** a native candidate is proposed for release
- **THEN** pinned released/current consumer versions SHALL run representative 100k and 1M public-corpus or synthetic digest, performance, allocation and memory checks
- **AND** any unfinished scope or material regression SHALL require explicit disposition before release.
