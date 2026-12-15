export type SaveCalendarResponse = {
  msg: 'Schedule saved'
}

export type { AvailabilitySharingDecision } from './vocabulary/calendar.js'

export type AvailabilitySharingPreference = {
  canOptIn: boolean
  hasHours: boolean
  sharing: boolean
  hasHandledSharingPrompt: boolean
}
