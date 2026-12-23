// The API matches these exact sentences, and a web app on an older package version keeps sending the
// old wording. To reword one, first give the new wording its own report_reasons row and have Subway
// treat both the same everywhere it compares a reason (bans and emails too), then switch High Line,
// then drop the old wording from the code. Keep its row, since past reports point to it.
export type StudentReportReason =
  | 'Coach asked me to connect off of UPchieve'
  | 'Coach made me feel uncomfortable or unsafe'
  | 'Coach used inappropriate language'
  | 'Coach talked about inappropriate and offensive topics'

export type CoachReportReason =
  | '[Immediate ban] Student extremely rude/inappropriate'
  | 'I am worried for the immediate safety of this student'

export type ReportReason = StudentReportReason | CoachReportReason
