// Compile-time proofs that the package's restated types match subway's.
import type { ReportDirectMessagePayload } from '@upchieve/api-contracts/direct-messages'
import type { DirectMessageReportInput } from '../services/DirectMessageReportService'
import type { Assert, Equal } from '../utils/type-utils'

// The service takes any string as the reason and refuses the ones it doesn't know.
type PayloadWithAnyReason = {
  [K in keyof ReportDirectMessagePayload]: K extends 'reportReason'
    ? string
    : ReportDirectMessagePayload[K]
}

export type DirectMessageReportInputMatches = Assert<
  Equal<PayloadWithAnyReason, DirectMessageReportInput>
>
