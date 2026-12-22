// Compile-time proofs that the package's restated types match subway's.
import type { SessionTranslationOutcome } from '@upchieve/api-contracts/sessions'
import type { SessionTranslationOutcome as SubwaySessionTranslationOutcome } from '../models/SessionTranslation'
import type { Assert, Equal } from '../utils/type-utils'

export type SessionTranslationOutcomeMatches = Assert<
  Equal<SessionTranslationOutcome, SubwaySessionTranslationOutcome>
>
