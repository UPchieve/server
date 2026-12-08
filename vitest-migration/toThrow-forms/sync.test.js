const reasons = { undefined: undefined, string: 'boom x', plainObject: { message: 'boom x' }, error: new Error('boom x') }
const forms = {
  'toThrow()': (f) => expect(f).toThrow(),
  "toThrow('boom')": (f) => expect(f).toThrow('boom'),
  'toThrow(/boom/)': (f) => expect(f).toThrow(/boom/),
  'toThrow(Error)': (f) => expect(f).toThrow(Error),
}
for (const [f, run] of Object.entries(forms))
  for (const [r, v] of Object.entries(reasons))
    test(`sync ${f} | throws ${r}`, () => { run(() => { throw v }) })
