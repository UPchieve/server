import type { AnalyticPersonPropertiesPublic } from './analytics.js'
import type {
  NTHSGroupJoinPublic,
  NTHSGroupWithMemberInfoPublic,
} from './nths-groups.js'
import type { TeacherClassPublic } from './teachers.js'

export type StudentClassResponse =
  | { teacherClass: TeacherClassPublic }
  | { isExistingStudent: boolean }

export type NTHSJoinGroupResponse =
  | {
      NTHSGroup: NTHSGroupWithMemberInfoPublic
    }
  | {
      groups: NTHSGroupWithMemberInfoPublic[]
    }
  | {
      isExistingVolunteer: boolean | null
      isExistingStudent?: boolean
    }

export type NTHSInviteCodeResponse = {
  NTHSGroup: NTHSGroupJoinPublic
}

// TODO: Refactor to only use `NTHSInviteCodeResponse`?
export type NTHSInviteCodeInvitationResponse = {
  NTHSgroup?: NTHSGroupJoinPublic
}

export type ContactSubmissionResponse =
  | {
      message: 'contact form submission has been sent'
    }
  | { error: string }

export type FeatureFlagResponse =
  | {
      id: string
      featureFlags: Record<string, string | boolean>
      featureFlagPayloads: Record<string, unknown>
      personProperties: Partial<AnalyticPersonPropertiesPublic>
      isIdentifiedID?: boolean
    }
  | {
      id: string
      isIdentifiedID?: boolean
    }
