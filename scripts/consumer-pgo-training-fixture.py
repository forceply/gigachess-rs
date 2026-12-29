#!/usr/bin/env python3
"""Derive an additional training-only generator from the pinned user-owned MIT fixture.
The original held-out generator and driver source remain unchanged. Different complete
moves and metadata, not merely fewer records, make both record families disjoint.
"""
from pathlib import Path
import sys
root=Path(sys.argv[1]); source=(root/'fixture.rs').read_text()
substitutions={
    'Player{:06}':'TrainPlayer{:06}',
    'Event{id:02}':'TrainEvent{id:02}',
    '2025u32':'2024u32',
    'Tok::Mv("e2e4"), Tok::Mv("e7e5"), Tok::End':'Tok::Mv("e2e4"), Tok::Mv("e7e5"), Tok::Mv("g1f3"), Tok::Mv("b8c6"), Tok::End',
    'Tok::Mv("f2f3"),\n                    Tok::Mv("e7e5"),\n                    Tok::Mv("g2g4"),\n                    Tok::Mv("d8h4"),':'Tok::Mv("d2d4"),\n                    Tok::Mv("d7d5"),\n                    Tok::Mv("c1f4"),\n                    Tok::Mv("g8f6"),',
    '"e2e4 e7e5"':'"e2e4 e7e5 g1f3 b8c6"',
    '"f2f3 e7e5 g2g4 d8h4"':'"d2d4 d7d5 c1f4 g8f6"',
}
for old,new in substitutions.items():
    assert old in source,old
    source=source.replace(old,new)
assert 'Tok::Mv("f2f3")' not in source and '"e2e4 e7e5"' not in source
(root/'pgo_training_fixture.rs').write_text(source)
