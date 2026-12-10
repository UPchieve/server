export type SaveCalendarResponse = {
  msg: 'Schedule saved'
}

export type AvailabilitySharingDecision = 'share' | 'keep_private' | 'dismissed'

export type AvailabilitySharingPreference = {
  canOptIn: boolean
  hasHours: boolean
  sharing: boolean
  hasHandledSharingPrompt: boolean
}
