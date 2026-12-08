"""How often each counted line ran under each runner. Exits 1 if any line ran a different
number of times, or if a log doesn't show its counter loaded or holds anything but counter ids.
Usage: compare-line-counts.py <lines file> <jest log> <vitest log>"""
import collections, sys
lines_file, jest_log, vitest_log = sys.argv[1:]
LOADED = 'counter loaded'
count = lambda f: collections.Counter(l.strip() for l in open(f) if l.strip())
j, v = count(jest_log), count(vitest_log)
ids = [l.strip() for l in open(lines_file) if l.strip()]
problems = []
for name, c in (('jest', j), ('vitest', v)):
    if not c[LOADED]:
        problems.append(f'{name}: the counter never loaded')
    stray = sorted(set(c) - set(ids) - {LOADED})
    if stray:
        problems.append(f'{name}: {len(stray)} log lines are not counter ids, such as {stray[0]!r}')
differ = [i for i in ids if j[i] != v[i]]
print('; '.join(problems) if problems else
      f'{len(ids) - len(differ)} of {len(ids)} lines ran equally often under both; '
      f'{sum(1 for i in ids if j[i] == v[i] == 0)} of those ran under neither')
for i in ids:
    print(i, j[i], v[i], 'DIFFERENT' if i in differ else '')
sys.exit(1 if differ or problems else 0)
