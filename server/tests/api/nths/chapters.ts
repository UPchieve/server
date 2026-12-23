import { GRADES } from '../../../constants/user'
import { Ulid } from '../../../models/pgUtils'
import { decideCandidateApplication } from '../../../models/NTHSApplication'
import { NTHSCandidateApplicationStatus } from '../../../models/NTHSGroups'
import { signedInAs } from '../app'
import { createCoach, emailOf } from '../people'

export const ANSWERS = {
  whyStartChapter: 'My school has nothing like this',
  leadershipExperience: 'I run the debate club',
  recruitmentIdea: 'Ask every club president',
  motivatingCoaches: 'Weekly check-ins',
  commitWeeklyHours: true,
  commitRecruitThreeTutors: true,
  commitHostFourMeetings: true,
  commitFortyTutoringHours: true,
  commitRecruitKnownHighSchoolers: true,
}

export const HAND_ENTERED_SCHOOL = {
  name: 'A School Not In Our Data',
  city: 'Denver',
  state: 'CO',
}

export function applyAs(userId: Ulid, overrides: Record<string, unknown> = {}) {
  return signedInAs(userId).post('/api/nths-application', {
    unlistedSchool: HAND_ENTERED_SCHOOL,
    gradeLevel: GRADES.TENTH,
    responses: ANSWERS,
    ...overrides,
  })
}

// Staff decide applications in Retool, which runs this same statement.
export async function decideApplication(
  userId: Ulid,
  decision: 'approved' | 'denied'
) {
  await decideCandidateApplication({
    userId,
    status: NTHSCandidateApplicationStatus[decision],
    deniedNotes: decision === 'denied' ? 'Not enough detail' : undefined,
  })
}

export type Chapter = { id: string; inviteCode: string; president: Ulid }

export async function foundChapter(
  overrides: Record<string, unknown> = {}
): Promise<Chapter> {
  const president = await createCoach()
  await applyAs(president, overrides).expect(200)
  await decideApplication(president, 'approved')
  const { body } = await signedInAs(president)
    .post('/api/nths-groups/new')
    .expect(200)
  const { id, inviteCode } = body.group.groupInfo
  return { id, inviteCode, president }
}

export async function addMember(chapter: Chapter): Promise<Ulid> {
  const userId = await createCoach()
  await signedInAs(userId)
    .post('/api-public/nths-groups/join', {
      inviteCode: chapter.inviteCode,
      email: await emailOf(userId),
    })
    .expect(200)
  return userId
}

export function leaveChapter(chapter: Chapter, userId: Ulid) {
  return signedInAs(userId).delete(`/api/nths-groups/${chapter.id}/leave`)
}
