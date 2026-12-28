#!/usr/bin/env python3
"""Temporary, exact-production PgnVault consumer migration for benchmark only.

No permanent patch or upstream consumer modification. Only the central strict
SAN exports and suffix policy resolve to the candidate GigaChess. The legacy
FastReplayBoard public experimental API is intentionally not migrated here.
"""
from pathlib import Path
import sys
p=Path(sys.argv[1]); san=p/'crates/pgnvault-core/src/san.rs'; policy=p/'crates/pgnvault-core/src/policy.rs'
s=san.read_text()
start=s.index('/// Typed SAN resolution errors required by'); end=s.index('#[derive(Copy, Clone, Debug)]\nenum ParsedSan',start)
s=s[:start]+'''pub use gigachess::san::{ResolvedSan, SanError, resolve_san_strict,
    resolve_san_strict_and_play, resolve_san_strict_and_play_bytes,
    resolve_san_strict_and_play_fast_bytes};

'''+s[end:]
start=s.index('/// Resolve a strict Edwards 1994 SAN token directly');end=s.index('/// High-throughput strict-SAN replay board',start)
s=s[:start]+s[end:]
san.write_text(s)
s=policy.read_text();start=s.index('/// Check/mate suffix validation policy');end=s.index('/// Ruleset selection for semantic replay',start)
s=s[:start]+'pub use gigachess::san::SuffixPolicy;\n\n'+s[end:];policy.write_text(s)
