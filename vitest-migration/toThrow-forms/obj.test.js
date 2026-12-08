const reasons = { undefined: undefined, string: 'boom x', plainObject: { message: 'boom x' }, error: new Error('boom x') }
for (const [r, v] of Object.entries(reasons))
  test(`rejects.toThrow(new Error('boom x')) | rejects with ${r}`, async () => { await expect(Promise.reject(v)).rejects.toThrow(new Error('boom x')) })
