## ADDED Requirements

### Requirement: Independent native WASM package

GigaChess SHALL provide an optional MIT-licensed npm WASM package based on the same checked native engine with no native-core or pure-TypeScript dependency regression. Browser and Node packaging SHALL have explicit initialization, a pinned artifact and typed exports.

#### Scenario: Import without initialize

- **WHEN** a consumer imports the package without initializing it
- **THEN** no WASM fetch, compile or load is initiated.

#### Scenario: Installed consumer

- **WHEN** a consumer installs the verified npm archive in Node or a browser bundler
- **THEN** the documented import resolves, initializes the admitted binary and performs legal board operations.

#### Scenario: Incompatible caller-supplied binary

- **WHEN** an explicitly provided WASM module reports a different actual native core version
- **THEN** initialization rejects the module, cannot mark the API ready, and Board creation remains disabled.

### Requirement: Checked portable board contract

The WASM API SHALL preserve explicit Standard/Chess960 identity, checked Board96, canonical Move2, SAN, Polyglot/FIDE keys and native null-move semantics. It SHALL not expose mutable native data or publish a partial failing replay.

#### Scenario: Malformed or illegal input

- **WHEN** a consumer submits invalid FEN, malformed Board96, invalid numeric Move2, illegal move or an invalid stream
- **THEN** rejected input cannot mutate the previous validated board, and invalid batch produces no output.

#### Scenario: Caller-owned move list

- **WHEN** a consumer requests moves into a valid typed array
- **THEN** the returned count and words match native rules, and later calls, native memory growth and disposal cannot mutate prior owned output.

### Requirement: Honest workload-specific comparative evidence

Qualification SHALL verify paired native/JS/WASM correctness and representative warm/cold performance, allocation, package size and browser cells, including unfavorable results; release SHALL require independent archived-package checks followed by published-package remeasurement before marketing.

#### Scenario: Qualification incomplete

- **WHEN** correctness, packaging, benchmark coverage or independent release approval is missing
- **THEN** the candidate is held and no npm publication or fastest claim is authorized.
