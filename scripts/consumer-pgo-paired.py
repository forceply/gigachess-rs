#!/usr/bin/env python3
"""Check exact same-engine logical outputs and retain native timing/RSS observations.
Scope: immutable public Lichess/owned synthetic fixture, exact same consumer source,
exact registry runtime dependencies and immutable public fixture commit; only application PGO treatment differs. No migration or publication.
"""
import json, pathlib, statistics, sys
p=pathlib.Path(sys.argv[1]); cases=sorted(x.name.removesuffix('-baseline-1.json') for x in p.glob('*-baseline-1.json'))
assert cases

def stable(obj):
    if isinstance(obj, dict):
        return {k:stable(v) for k,v in obj.items() if not(k.endswith('_ns') or k in ('samples_ns','peak_scratch_bytes','retained_bytes','stored_bytes','distribution_compacted_bytes','index_bytes'))}
    if isinstance(obj,list):return [stable(v) for v in obj]
    return obj

def timings(obj,prefix=''):
    out={}
    if isinstance(obj,dict):
        for k,v in obj.items():
            name=prefix+'/'+k
            if k=='samples_ns' and isinstance(v,list):
                out[name]=statistics.median(v)
            elif k.endswith('_ns') and isinstance(v,(int,float)):
                out[name]=v
            elif isinstance(v,(dict,list)):
                out.update(timings(v,name))
    elif isinstance(obj,list):
        for i,v in enumerate(obj):out.update(timings(v,prefix+'/'+str(i)))
    return out
reports=[]
for case in cases:
    arms={}
    for side in ('baseline','candidate'):
        observations=[json.loads((p/f'{case}-{side}-{i}.json').read_text()) for i in (1,2)]
        arms[side]=observations
    reference=stable(arms['baseline'][0]);
    for side,obs in arms.items():
        for i,r in enumerate(obs):
            assert stable(r)==reference,(case,side,i,stable(r),reference)
    ta=[timings(x) for x in arms['baseline']]; tb=[timings(x) for x in arms['candidate']]
    assert ta[0].keys()==ta[1].keys()==tb[0].keys()==tb[1].keys()
    comparative={}
    for k in ta[0]:
        a=statistics.median(x[k] for x in ta); b=statistics.median(x[k] for x in tb)
        comparative[k]={'baseline_median_ns':a,'candidate_median_ns':b,'speedup':a/b if b else None,'controls': [ta[0][k]/ta[1][k] if ta[1][k] else None,tb[0][k]/tb[1][k] if tb[1][k] else None]}
    reports.append({'case':case,'identity':reference,'comparative':comparative,'status':'exact_reported_outputs_match'})
(p/'driver-paired-summary.json').write_text(json.dumps(reports,indent=2)+'\n')
print('PASS exact reported semantic outputs:', ', '.join(cases))
for r in reports:
    print(r['case'], {k:round(v['speedup'],3) if v['speedup'] else None for k,v in r['comparative'].items()})
