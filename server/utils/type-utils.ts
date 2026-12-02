import Case from 'case'
import { InputError } from '../models/Errors'
import { Ulid, Uuid } from '../models/pgUtils'
import { Uuid4, Exception } from 'id128'

// Typecheck framework taken from https://stackoverflow.com/a/58861766

// Use via asOptional(asPrimitive)
export function asOptional<T>(as: (s: unknown, errMsg?: string) => T) {
  return function (s: unknown, errMsg?: string): T | undefined {
    if (s === undefined || s === null || s === 'null') return undefined
    return as(s, errMsg)
  }
}

export function asNullable<T>(as: (s: unknown, errMsg?: string) => T) {
  return function (s: unknown, errMsg?: string): T | null {
    if (s === null || s === 'null') return null
    return as(s, errMsg)
  }
}

export function asUlid(s: unknown, errMsg = ''): Ulid {
  if (typeof s === 'string') return s as string
  throw new InputError(`${errMsg} ${s} is not a string`)
}

// Accepts the dashed form Postgres renders and the undashed 32-hex form
// getDbUlid produces.
const CANONICAL_UUID =
  /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[0-9a-f]{32})$/i

export function isUuid(s: unknown): s is Uuid {
  return typeof s === 'string' && CANONICAL_UUID.test(s)
}

// A malformed id becomes a 422 here instead of a 500 from the driver.
export function asUuid(s: unknown, errMsg = ''): Uuid {
  if (isUuid(s)) return s
  throw new InputError(`${errMsg} ${s} is not a uuid`)
}

// Primitive typechecks
export function asString(s: unknown, errMsg = ''): string {
  if (typeof s === 'string') return s as string
  throw new InputError(`${errMsg} ${s} is not a string`)
}

export function asCamelCaseString(s: unknown, errMsg = ''): string {
  const str = asString(s, errMsg)
  return Case.camel(str)
}

export function asNumber(s: unknown, errMsg?: string): number {
  if (typeof s === 'number') return s as number
  else {
    const coerced = isNaN(parseInt(s as string))
      ? parseFloat(s as string)
      : parseInt(s as string)
    if (!isNaN(coerced)) return coerced as number
  }
  throw new InputError(`${errMsg} : ${s} is not a number`)
}

export function asBoolean(s: unknown, errMsg?: string): boolean {
  if (typeof s === 'boolean') return s as boolean
  if (s === 'true') return true
  if (s === 'false') return false
  throw new InputError(`${errMsg} : ${s} is not a boolean`)
}

// Use via asArray(asPrimitive)
export function asArray<T>(as: (s: unknown, errMsg?: string) => T) {
  return function (s: unknown, errMsg?: string): T[] {
    if (Array.isArray(s)) {
      const maybeT = s as T[]
      if (
        maybeT.every((item) => {
          as(item, errMsg) // running `asFoo` validator will throw if it fails
          return true
        })
      )
        return maybeT as T[]
    }
    throw new InputError(`${errMsg} : ${s} is not an array of the given type`)
  }
}

export function asObject(s: unknown, errMsg = ''): Record<string, unknown> {
  if (typeof s === 'object' && s !== null && !Array.isArray(s))
    return s as Record<string, unknown>
  throw new InputError(`${errMsg} ${s} is not an object`)
}

export function asDate(s: unknown, errMsg?: string): Date {
  const date =
    typeof s === 'string' ? new Date(s) : s instanceof Date ? s : null

  if (date && !isNaN(date.getTime())) return date

  throw new InputError(`${errMsg} : ${s} is not a valid Date`)
}

export function asFunction(s: unknown, errMsg?: string): Function {
  if (typeof s === 'function') return s as Function
  throw new InputError(`${errMsg} : ${s} is not a function`)
}

export function asAny(s: unknown): any {
  return s as any
}

/**
 * asEnum<T>(enum)
 * example usage: asEnum<USER_BAN_REASON>(USER_BAN_REASON)
 *
 * @todo: create better usage -> asEnum<USER_BAN_REASON>(USER_BAN_REASON.ADMIN)
 **/
export function asEnum<T>(e: any) {
  return function (s: unknown, errMsg?: string) {
    for (const value of Object.values(e)) {
      if (value === s) return s as T
    }
    throw new InputError(`${errMsg} : ${s} is not a type of the given enum`)
  }
}

type KeyValidators<T> = {
  [P in keyof T]-?: (s: unknown, errMsg?: string) => T[P]
}

/**
 * Typecheck Factory use:
 *
 * interface Foo {
 *     bar: string,
 *     baz?: number
 * }
 * interface Fizz {
 *     buzz: Foo
 * }
 *
 * const asFoo = asFactory<Foo>({
 *     bar: asString,
 *     baz: asOptional(asNumber)
 * })
 *
 * const asFizz = asFactory<Fizz>({
 *     buzz: asFoo
 * })
 */
export function asFactory<T extends object>(keyValidators: KeyValidators<T>) {
  return function (data: unknown, errMsg = ''): T {
    if (typeof data === 'object' && data !== null) {
      const validated: Partial<T> = {}
      const maybeT = data as T
      for (const key of Object.keys(keyValidators) as Array<keyof T>) {
        validated[key] = keyValidators[key](
          maybeT[key],
          errMsg + (key as string) + ':'
        )
      }
      return validated as T
    }
    throw new InputError(`${errMsg}: data is not compatible with type`)
  }
}

// @note: proof of concept
export function asUnion<T>(fns: ((s: unknown, errMsg?: string) => T)[]) {
  return function (s: unknown, errMsg?: string) {
    if (Array.isArray(fns)) {
      const errors = []
      const isUnion = false
      for (const fn of fns) {
        try {
          const maybeT = fn(s, errMsg)
          return maybeT
        } catch (error) {
          errors.push(error)
        }
      }
      if (!isUnion) throw new Error(errors.join(', '))
    } else
      throw new InputError(`${errMsg} : ${fns} is not an array of validators`)
  }
}

// helper to check if the incoming ID is a PG id or mongo id
// TODO: remove once mongo ids are no longer stored in cached jobs
export function isPgId(id: string): boolean {
  try {
    Uuid4.fromCanonical(id)
    return true
  } catch (err) {
    if (err instanceof Exception.InvalidEncoding) return false
    throw err
  }
}

export type ExtractValues<T extends { readonly [k: string]: string }> =
  T[keyof T]

export type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
    ? true
    : false

export type Assert<T extends true> = T

export type OptionalKeys<T> = {
  [K in keyof T]-?: {} extends Pick<T, K> ? K : never
}[keyof T]
