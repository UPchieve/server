import type config from '../../config'

// The real config is `as const`, so its string values and arrays are literal types that test placeholders can't match.
type TestConfig<T = typeof config> = T extends string
  ? string
  : T extends readonly (infer Item)[]
    ? readonly TestConfig<Item>[]
    : T extends object
      ? { [K in keyof T]?: TestConfig<T[K]> }
      : T

export type MockedConfigModule = { default: TestConfig }

/** Write values onto a read-only config object; the returned function puts back what was there and deletes keys that were absent. */
export function overrideConfig<T extends object>(
  target: T,
  values: Partial<T>
): () => void {
  const previous = new Map<string, unknown>()
  const absent: string[] = []
  for (const key of Object.keys(values)) {
    if (key in target) previous.set(key, Reflect.get(target, key))
    else absent.push(key)
  }
  Object.assign(target, values)
  return () => {
    for (const [key, value] of previous) Reflect.set(target, key, value)
    for (const key of absent) Reflect.deleteProperty(target, key)
  }
}
