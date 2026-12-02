// Compile-time proofs that the package's restated types match subway's.
import type {
  AnswerMap,
  MaterialType,
  TrainingCoursesPublic,
  TrainingQuiz,
} from '@upchieve/api-contracts/training'
import type {
  MaterialType as SubwayMaterialType,
  TRAINING_QUIZZES,
} from '../constants'
import type {
  AnswerMap as SubwayAnswerMap,
  TrainingCourses,
} from '../types/training'
import type { Assert, Equal, OptionalKeys } from '../utils/type-utils'

export type MaterialTypeMatches = Assert<
  Equal<MaterialType, `${SubwayMaterialType}`>
>
export type TrainingQuizMatches = Assert<
  Equal<TrainingQuiz, `${TRAINING_QUIZZES}`>
>
export type AnswerMapMatches = Assert<Equal<AnswerMap, SubwayAnswerMap>>

export type TrainingCoursesKeysMatch = Assert<
  Equal<keyof TrainingCoursesPublic, `${keyof TrainingCourses}`>
>
export type TrainingCoursesOptionalityMatches = Assert<
  Equal<OptionalKeys<TrainingCoursesPublic>, `${OptionalKeys<TrainingCourses>}`>
>
