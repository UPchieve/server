// Compile-time proofs that the package's restated types match subway's.
import type {
  TutorBotHumanSenderType,
  TutorBotSenderType,
} from '@upchieve/api-contracts/tutor-bot'
import type {
  TutorBotHumanSenderType as SubwayTutorBotHumanSenderType,
  TutorBotSenderType as SubwayTutorBotSenderType,
} from '../types/tutor-bot'
import type { Assert, Equal } from '../utils/type-utils'

export type TutorBotSenderTypeMatches = Assert<
  Equal<TutorBotSenderType, SubwayTutorBotSenderType>
>
export type TutorBotHumanSenderTypeMatches = Assert<
  Equal<TutorBotHumanSenderType, SubwayTutorBotHumanSenderType>
>
