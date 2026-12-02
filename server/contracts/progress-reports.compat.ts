// Compile-time proofs that the package's restated types match subway's.
import type {
  ProgressReportFocusAreas,
  ProgressReportInfoTypes,
  ProgressReportStatuses,
} from '@upchieve/api-contracts/progress-reports'
import type {
  ProgressReportFocusAreas as SubwayProgressReportFocusAreas,
  ProgressReportInfoTypes as SubwayProgressReportInfoTypes,
  ProgressReportStatuses as SubwayProgressReportStatuses,
} from '../models/ProgressReports/types'
import type { Assert, Equal } from '../utils/type-utils'

export type ProgressReportStatusesMatches = Assert<
  Equal<ProgressReportStatuses, SubwayProgressReportStatuses>
>
export type ProgressReportFocusAreasMatches = Assert<
  Equal<ProgressReportFocusAreas, SubwayProgressReportFocusAreas>
>
export type ProgressReportInfoTypesMatches = Assert<
  Equal<ProgressReportInfoTypes, SubwayProgressReportInfoTypes>
>
