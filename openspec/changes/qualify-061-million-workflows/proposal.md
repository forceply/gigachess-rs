## Why
The current published release has only source-matched public peer evidence on a 300-game corpus. Actual downstream 1M qualification compares previous ForcePly versions, not competing rules libraries. Provide a reproducible current installed-package comparison without extrapolating the smaller sample.

## What Changes
- A nonpublishing benchmark-only harness for exact registry GigaChess 0.6.1 and Shakmaty 0.31.0 (black-box public APIs).
- Public pinned CC0-derived 1,000,000-game standard corpus; independently decode exact ordered 66,636,922 mainline moves using a separate published CBVault0.9.1 preprocessing binary.
- Three equally scoped workflows: checked packed input to final Polyglot/checker state, legal SAN-token replay to the same endpoint, and checked packed replay observing those values after every ply. Optional certify+replay cold packed admission is distinct and charged fully.
- Separate repeated first measured full pass and repeated warm passes, process CPU/RSS, exact output parity and all slower outcomes.

## Impact
No runtime, public API, package manifest, release, default, or database consumer changes. No restricted source inspection/copy. No claim of whole database import, PGN lexing, disk I/O or universal speed.
