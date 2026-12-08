"""Runs Jest by hand on each mutant only Jest's tests killed (compare-mutants.js's LOST KILL
lines). Stryker counts a run that outlasts its time limit as a kill; most of these are that.
For each: apply the mutant to the Jest checkout's source, run the Jest test files that cover it
(every file, for a mutant in code that runs as its module loads) with no Stryker limit (a 300 s
cap catches a real hang), record whether Jest fails, put the source back. Stryker swaps a whole
expression, so an expression mutant goes in parentheses (`a ?? b ?? c` with `a && b` swapped
in must read `(a && b) ?? c`), unless it starts its line, where a leading `(` could join it to
the line above. A run with no tests counts as not run, never as a kill. First, as a control, a
mutant Jest killed outright: this must say FAILED.
Run from the Jest checkout. Usage: by-hand.py <jest stryker report> <compare-mutants output> <out.tsv>
Exits 1 if Jest's tests fail on any mutant (a kill Vitest loses) or the control doesn't fail."""
import json, re, subprocess, sys, time
report_path, compare_path, out_path = sys.argv[1:]
report = json.load(open(report_path))
rel = lambda f: re.sub(r'^.*?(?=server/)', '', f)
test_file = {t['id']: rel(f) for f, d in report['testFiles'].items() for t in d['tests']}
mutants = {}
for f, d in report['files'].items():
    for m in d['mutants']:
        s, e = m['location']['start'], m['location']['end']
        mutants[f"{rel(f)}:{s['line']}:{s['column']}-{e['line']}:{e['column']} {m['mutatorName']} {(m.get('replacement') or '').replace(chr(10), chr(92) + 'n')}"] = (rel(f), m)
lost = [l.split('LOST KILL ', 1)[1].rsplit('  (', 1)[0] for l in open(compare_path) if l.startswith('LOST KILL')]
control = next(k for k, (f, m) in mutants.items()
               if m['status'] == 'Killed' and len({test_file[t] for t in m.get('coveredBy') or []}) == 1)

def run(key):
    f, m = mutants[key]
    src = open(f).read()
    lines = src.split('\n')
    offset = lambda p: sum(len(x) + 1 for x in lines[:p['line'] - 1]) + p['column'] - 1
    a, b = offset(m['location']['start']), offset(m['location']['end'])
    # A static mutant's coveredBy names whichever test file loaded the module first, not the tests
    # that reach it, so like Stryker it runs every test file in the Jest config.
    files = [] if m.get('static') else sorted({test_file[t] for t in m.get('coveredBy') or []})
    rep = m['replacement']
    starts_line = not src[:a].rsplit('\n', 1)[-1].strip()
    if m['mutatorName'] != 'BlockStatement' and rep.strip() != ';' and not starts_line:
        rep = f'({rep})'
    open(f, 'w').write(src[:a] + rep + src[b:])
    t0 = time.time()
    try:
        p = subprocess.run(['perl', '-e', 'alarm shift; exec @ARGV', '300', 'npx', 'jest', '-c', 'jest.stryker.config.js', '--ci', '--maxWorkers=3', *files],
                           capture_output=True, text=True)
    finally:
        open(f, 'w').write(src)
    summary = ' '.join(re.findall(r'^Tests:.*$', p.stdout + p.stderr, re.M))
    total = re.search(r'(\d+) total', summary)
    if p.returncode in (142, -14):
        verdict = 'hung past 300 s'
    elif not total or total[1] == '0':
        verdict = 'did not run'
    else:
        verdict = 'passed' if p.returncode == 0 else 'FAILED'
    return verdict, p.returncode, round(time.time() - t0), files, summary

with open(out_path, 'w') as out:
    out.write('mutant\tjest_under_stryker\tjest_by_hand\texit\tseconds\ttest_files\tsummary\n')
    bad = 0
    for i, key in enumerate([control] + lost):
        verdict, rc, secs, files, summary = run(key)
        label = 'control' if i == 0 else mutants[key][1]['status']
        out.write(f"{key}\t{label}\t{verdict}\t{rc}\t{secs}\t{','.join(files)}\t{summary}\n"); out.flush()
        if verdict != ('FAILED' if i == 0 else 'passed'):
            bad += 1
        print(f"{'control' if i == 0 else f'{i}/{len(lost)}'} {verdict} {secs}s {key}", flush=True)
print(f'{len(lost)} mutants run by hand; {bad} not as expected')
sys.exit(1 if bad else 0)
