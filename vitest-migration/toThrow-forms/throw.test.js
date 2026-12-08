const reasons = { undefined: undefined, string: 'boom x', plainObject: { message: 'boom x' }, error: new Error('boom x') }
const forms = {
  'toThrow()': (p) => expect(p).rejects.toThrow(),
  "toThrow('boom')": (p) => expect(p).rejects.toThrow('boom'),
  'toThrow(/boom/)': (p) => expect(p).rejects.toThrow(/boom/),
  'toThrow(Error)': (p) => expect(p).rejects.toThrow(Error),
}
for (const [f, run] of Object.entries(forms))
  for (const [r, v] of Object.entries(reasons))
    test(`${f} | rejects with ${r}`, async () => { await run(Promise.reject(v)) })
