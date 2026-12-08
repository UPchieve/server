"""Puts a hit counter on each listed line of a checkout's source, without changing what the code
does: the counter call goes inside an expression the line already has, as `(counter, expr)`.
Each line's shape must match a rule below, or an edit written for that line; otherwise this
stops and says which line, so a new shape gets a rule rather than a guess.
Usage: count-lines.py <checkout> <lines file: file:line per line>"""
import re, sys

root, list_file = sys.argv[1:]
counter = lambda i: f"(globalThis as any).__countLine?.('{i}')"

# Line shapes, tried in order; {p} is the counter. A rule returns None for a line whose expression
# goes on past it (it ends opening a bracket), since wrapping it would need the line it ends on.
opens = lambda s: s.endswith(('(', '{', '['))
RULES = [
    (r'throw new ([\w.]+)\(', lambda m, p: f'throw new ({p}, {m[1]})('),
    (r'^(\s*)return \($', lambda m, p: f'{m[1]}return ({p}, '),
    (r'^(\s*)return (.+)$', lambda m, p: None if opens(m[2]) else f'{m[1]}return ({p}, {m[2]})'),
    (r'await (\w+)\.(\w+)\(', lambda m, p: f'await ({p}, {m[1]}).{m[2]}('),
    (r'await (\w+)\(', lambda m, p: f'await ({p}, {m[1]})('),
    (r'\} else resError\(', lambda m, p: f'}} else ({p}, resError)('),
    (r'\} else if \((.*)\) \{$', lambda m, p: f'}} else if ({p}, {m[1]}) {{'),
    (r'^(\s*)if \((.*)\)( \{)?$', lambda m, p: f'{m[1]}if ({p}, {m[2]}){m[3] or ""}'),
    (r'^(\s*)if \((.*)\) (return\b.*)$', lambda m, p: f'{m[1]}if ({p}, {m[2]}) {m[3]}'),
    (r'^(\s*)continue$', lambda m, p: f'{m[1]}{{ {p}; continue }}'),
    (r'^(\s*)([\w.]+)\.(\w+)\+\+$', lambda m, p: f'{m[1]}({p}, {m[2]}).{m[3]}++'),
    (r'^(\s*)(logger|res)\.', lambda m, p: f'{m[1]}({p}, {m[2]}).'),
    (r'^(\s*)(this(?:\.\w+)+ = )(.+)$', lambda m, p: None if opens(m[3]) else f'{m[1]}{m[2]}({p}, {m[3]})'),
    (r'^(\s*)(private \w+ = )debounce\($', lambda m, p: f'{m[1]}{m[2]}({p}, debounce)('),
    (r'^(\s*)((?:readonly |private )?\w+(?:: \w+)? = )(.+)$', lambda m, p: None if opens(m[3]) else f'{m[1]}{m[2]}({p}, {m[3]})'),
    (r'^(\s*)((?:const|let) \w+(?:: \w+)? = )(.+)$', lambda m, p: None if opens(m[3]) else f'{m[1]}{m[2]}({p}, {m[3]})'),
    (r"^(\s*)(['\"].*['\"])$", lambda m, p: f'{m[1]}({p}, {m[2]})'),
    (r'^(\s*)([\w.]+\.\w+\(.*\)),$', lambda m, p: f'{m[1]}({p}, {m[2]}),'),
    (r'\(\) => ', lambda m, p: f'(_e?: unknown, _p = {p}) => '),
    (r'\((\[?[\w, ]+\]?)\) => ', lambda m, p: f'({m[1]}, _i?: unknown, _a?: unknown, _p = {p}) => '),
]

# Lines no rule fits: file:line -> (text on the line, its replacement, which line to edit
# counting from the listed one).
EDITS = {
    'server/models/Assignments/queries.ts:165': ('const filtered = assignmentSessions.filter(', 'const filtered = ({p}, assignmentSessions).filter(', 0),
    # the line before ends in `})`, so lead with `;`
    'server/models/Assignments/queries.ts:172': ('assignmentsWithSessions.push({', ';({p}, assignmentsWithSessions).push({', 0),
    # the body of an if without braces, so no leading `;`
    'server/models/Availability/queries.ts:283': ('errors.push(', '({p}, errors).push(', 0),
    'server/models/ProgressReports/queries.ts:245': ('return result.map(', 'return ({p}, result).map(', 0),
    'server/models/ProgressReports/queries.ts:277': ('return result.map(', 'return ({p}, result).map(', 0),
    'server/models/SessionMeeting/queries.ts:24': ('return', 'return void {p}', 0),
    'server/services/ClaudeService.ts:49': ('constructor(readonly failures: ClaudeFailure[]) {', 'constructor(readonly failures: ClaudeFailure[], _p = {p}) {', 0),
    # the line before ends in `{`, so no leading `;`
    'server/services/NTHSRenewalService.ts:281': ('renewals.push(', '({p}, renewals).push(', 0),
    'server/services/NTHSRenewalService.ts:305': ('renewals.push(', '({p}, renewals).push(', 0),
    'server/services/MatchScoringService/facts.ts:33': ('async () =>', 'async (_ctx?: unknown, _p = {p}) =>', 0),
    # the listed line opens an arrow function's parameters: count calls at its first statement
    'server/services/WebSocketEmitterService/index.ts:43': ('const roomId = channel.slice', '{p}; const roomId = channel.slice', 5),
}

def continues(src, n):
    """Whether a line starting with `(` after line n would be read as a call on it: the code is
    written without semicolons, so it would, unless line n ends a statement or opens a block, or is
    the header of a braceless if, else or loop, whose body the line is."""
    prev = next((l.strip() for l in reversed(src[:n]) if l.strip() and not l.strip().startswith('//')), '')
    if re.match(r'^(\}\s*)?(if|else if|for|while)\b.*\)$', prev) or re.search(r'\belse$', prev):
        return False
    if prev == ')':
        raise SystemExit(f'line {n + 1} follows a lone `)`, which may close a call or an if: give it an edit')
    return bool(re.search(r'[\w)\]}\'"`]$', prev))

def by_rule(src, n, p, where):
    line = src[n - 1]
    for pattern, rewrite in RULES:
        m = re.search(pattern, line)
        if m and (new := rewrite(m, p)) is not None:
            new = line[:m.start()] + new + line[m.end():]
            if new.lstrip().startswith('(') and continues(src, n - 1):
                new = re.sub(r'^(\s*)', r'\1;', new, count=1)
            return new
    raise SystemExit(f'no rule for {where}: {line!r}')

files = {}
for item in (l.strip() for l in open(list_file)):
    if item:
        files.setdefault(item.rsplit(':', 1)[0], []).append(item)
for f, ids in files.items():
    path = f'{root}/{f}'
    src = open(path).read().split('\n')
    for i in ids:
        n = int(i.rsplit(':', 1)[1])
        p = counter(i)
        if i in EDITS:
            old, new, at = EDITS[i]
            k = n - 1 + at
            if old not in src[k]:
                raise SystemExit(f'edit for {i} does not apply to line {k + 1}: {src[k]!r}')
            src[k] = src[k].replace(old, new.replace('{p}', p), 1)
        else:
            src[n - 1] = by_rule(src, n, p, i)
    open(path, 'w').write('\n'.join(src))
print('counting', sum(map(len, files.values())), 'lines in', len(files), 'files')
