// Compile-time proofs that the package's restated types match subway's.
import type { ReportDirectMessagePayload } from '@upchieve/api-contracts/direct-messages'
import type { DirectMessageReportInput } from '../services/DirectMessageReportService'
import type { Assert, Equal } from '../utils/type-utils'

export type DirectMessageReportInputMatches = Assert<
  Equal<ReportDirectMessagePayload, DirectMessageReportInput>
>
