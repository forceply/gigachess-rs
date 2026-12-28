#!/usr/bin/env python3
"""Normalize only matched rows; keep full raw and report calibration, not statistical certainty."""
import csv
import json
from pathlib import Path
import statistics
import sys
p=Path(sys.argv[1]); keys=("operation", "case", "library", "units_per_call")
def read(side, round):
    r={}
    for suffix in ('','.snapshot'):
        with (p/f'{side}-{round}{suffix}.tsv').open() as f:
            for row in csv.DictReader(f,delimiter='\t'):
                k=tuple(row[i] for i in keys)
                assert k not in r,k
                r[k]=float(row['median_ns'])
    return r
a,b,a2,b2=read('baseline',1),read('candidate',1),read('baseline',2),read('candidate',2)
assert a.keys()==b.keys()==a2.keys()==b2.keys()
rows=[]
for k in sorted(a):
    am=statistics.median((a[k],a2[k])); bm=statistics.median((b[k],b2[k]))
    rows.append(dict(zip(keys,k))|dict(a=am,b=bm,ratio=am/bm,control=a[k]/a2[k],repeat=b[k]/b2[k]))
(p/'paired.json').write_text(json.dumps(rows,indent=2)+'\n')
# Native comparisons only against actually timed peers at same operation and case/units.
# Don't collapse supplemental lanes with different observable state.
peer=[]
for row in rows:
    if row['library']!='giga':continue
    peers=[x for x in rows if x['library'] in ('shakmaty','cozy','chess','ultra','ferrum') and all(x[i]==row[i] for i in ('operation','case','units_per_call'))]
    if peers:
        best=min(peers,key=lambda x:x['b']); peer.append(dict(operation=row['operation'],case=row['case'],peer=best['library'],ratio=best['b']/row['b']))
(p/'peer.json').write_text(json.dumps(peer,indent=2)+'\n')
print(f'{len(rows)} paired rows, {len(peer)} candidate peer scenarios; nominal wins {sum(x["ratio"]>1 for x in peer)}. Preserve all losses and control ratios; not a significance claim.')
