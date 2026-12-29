## ADDED Requirements

### Requirement: Implicit FEN variant uses evidence from active castling rights
When ruleset identity is not explicitly supplied, the FEN parser SHALL infer Chess960 only from active castling geometry that cannot be Standard. A displaced king or rook belonging to an inactive right SHALL NOT imply Chess960. Standard-compatible geometry defaults to Standard, without falsely claiming to reconstruct lost explicit variant identity.

#### Scenario: Inactive side king moved
- **GIVEN** a playable position with Black `kq` rights, black king e8 and rooks a8/h8, and White king d1 with no White rights
- **WHEN** parsed without explicit variant
- **THEN** the Board96 variant SHALL be Standard and equal the exact explicit Standard byte representation.

#### Scenario: Active nonstandard geometry and explicit Chess960
- **GIVEN** a named active rook/king geometry not compatible with Standard
- **WHEN** parsed without explicit variant
- **THEN** the Board96 variant SHALL be Chess960; explicit Standard admission SHALL reject it.
- **AND** an explicitly Chess960 position with standard-compatible or absent castling geometry SHALL remain Chess960 without changing its Polyglot or repetition key solely due to variant identity.
