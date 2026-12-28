# Infer implicit FEN variant from active castling geometry

## Why
The published Rust 0.6 and current TypeScript native FEN parsers infer Chess960 when **either** king is away from its standard square while any castling right remains, even if the displaced king's color has no right. A valid Standard FEN `rnbqkb1r/ppppp1pp/3n1p2/8/1QP5/5P2/PP1PP1PP/RNBK1BNR b kq - 6 5` therefore produces Board96 variant byte 1 instead of Standard byte 0. Independent 0.7 baseline corpus qualification reproduced this in all four runner strata (run 52402632104). Every other Board96 byte matched. ScidVault SI3/SI4 currently uses implicit FEN parse and rejects inferred Chess960 as `UnsupportedVariant`; the error is therefore observable for legitimate Standard setup games.

## Change
- Infer Chess960 only when at least one **active** castling right has nonstandard king/rook geometry. Ignore inactive-side king/rook coordinates for inference; when geometry does not prove Chess960, infer Standard.
- Explicit authoritative variant still overrides inference where compatible; do not invent lost Chess960 provenance when plain FEN lacks distinguishing geometry.
- Preserve playable validation, Board96/moves2 wire layout, Polyglot/repetition keys, null, castling rights and FEN output. No downstream workaround, no silently changing explicit Chess960.

## Scope
Standalone upstream correctness fix. Test shared Rust/TypeScript exact vectors; a separate downstream qualification must verify SCID setup admission and no regression. Publication and consumer updates require owner sign-off.
