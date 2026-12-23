// Compile-time proofs that the package's restated types match subway's.
import type { ReportReason } from '@upchieve/api-contracts/vocabulary/reports'
import type { SESSION_REPORT_REASON } from '../constants'
import type { Assert, Equal } from '../utils/type-utils'

type SubwayReportReason =
  (typeof SESSION_REPORT_REASON)[keyof typeof SESSION_REPORT_REASON]

export type ReportReasonMatches = Assert<
  Equal<ReportReason, SubwayReportReason>
>
