import { randomUUID } from 'node:crypto'
import { vi } from 'vitest'
import { GRADES } from '../../../constants/user'
import { getClient } from '../../../db'
import { Ulid } from '../../../models/pgUtils'
import { decideCandidateApplication } from '../../../models/NTHSApplication'
import { NTHSCandidateApplicationStatus } from '../../../models/NTHSGroups'
import QueueService from '../../../services/QueueService'
import { signedInAs, signedInAsStaff } from '../app'
import {
  CoachOptions,
  createCoach,
  createStaff,
  createStudent,
  emailOf,
} from '../people'
import { createEndedSession } from '../sessions'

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

export async function createApprovedApplicant(
  overrides: Record<string, unknown> = {}
): Promise<Ulid> {
  const userId = await createCoach()
  await applyAs(userId, overrides).expect(200)
  await decideApplication(userId, 'approved')
  return userId
}

export async function foundChapter(
  overrides: Record<string, unknown> = {}
): Promise<Chapter> {
  const president = await createApprovedApplicant(overrides)
  const { body } = await signedInAs(president)
    .post('/api/nths-groups/new')
    .expect(200)
  const { id, inviteCode } = body.group.groupInfo
  return { id, inviteCode, president }
}

export async function joinByInvite(userId: Ulid, inviteCode: string) {
  return signedInAs(userId).post('/api-public/nths-groups/join', {
    inviteCode,
    email: await emailOf(userId),
  })
}

export async function addMember(
  chapter: Chapter,
  options: CoachOptions = {}
): Promise<Ulid> {
  const userId = await createCoach(options)
  const { status } = await joinByInvite(userId, chapter.inviteCode)
  if (status !== 200) throw new Error(`Joining failed with a ${status}`)
  return userId
}

export function leaveChapter(chapter: Chapter, userId: Ulid) {
  return signedInAs(userId).delete(`/api/nths-groups/${chapter.id}/leave`)
}

export function changeMember(
  chapter: Chapter,
  by: Ulid,
  member: Ulid,
  update: object
) {
  return signedInAs(by).put(
    `/api/nths-groups/${chapter.id}/members/${member}`,
    update
  )
}

export function removeMember(chapter: Chapter, userId: Ulid) {
  return changeMember(chapter, chapter.president, userId, { isActive: false })
}

export async function addAdmin(
  chapter: Chapter,
  options: CoachOptions = {}
): Promise<Ulid> {
  const userId = await addMember(chapter, options)
  await changeMember(chapter, chapter.president, userId, {
    role: 'admin',
  }).expect(204)
  return userId
}

export async function staff() {
  return signedInAsStaff(await createStaff())
}

export async function closeChapter(chapter: Chapter) {
  await (await staff())
    .post('/api/admin/nths/chapters/close', { chapterIds: [chapter.id] })
    .expect(200, { results: [{ chapterId: chapter.id, status: 'closed' }] })
}

export function memberUrl(chapter: Chapter, userId: Ulid) {
  return `/api/admin/nths/chapters/${chapter.id}/members/${userId}`
}

/** Undefined for someone who was never in the chapter. */
export async function membershipOf(chapter: Chapter, userId: Ulid) {
  const { status, body } = await (await staff()).get(memberUrl(chapter, userId))
  if (status === 422) return undefined
  if (status !== 200) throw new Error(`Member page failed with a ${status}`)
  return {
    role: body.member.roleName,
    title: body.member.title,
    current: !body.member.deactivatedAt,
  }
}

/** Needs `setUpNthsApi`: a chapter's renewal dates come from a Google Sheet. */
export async function chaptersOf(userId: Ulid) {
  const { body } = await signedInAs(userId).get('/api/nths-groups').expect(200)
  return body.groups
}

export function queuedFor(userId: Ulid, wanted: string) {
  return vi
    .mocked(QueueService.add)
    .mock.calls.filter(
      ([job, , data]) =>
        job === wanted && Object.values(data as object).includes(userId)
    )
    .map(([, options]) => options)
}

export async function approvedHoursAgo(userId: Ulid, hours: number) {
  await getClient().query(
    `UPDATE nths_candidate_applications
        SET activated_at = NOW() - make_interval(hours => $2) WHERE user_id = $1`,
    [userId, hours]
  )
}

export const newAdvisor = () => ({
  firstName: 'Test',
  lastName: 'Advisor',
  email: `advisor-${randomUUID()}@example.org`,
  title: 'Counselor',
})

export function submitAdvisor(chapter: Chapter, extra: object = {}) {
  return signedInAs(chapter.president).post(
    `/api/nths-groups/${chapter.id}/submit-school-affiliation`,
    { ...newAdvisor(), ...extra }
  )
}

export async function tutored(
  chapter: Chapter,
  userId: Ulid,
  { minutes = 45, daysAgo = 0 } = {}
) {
  // Only sessions after the member joined count, and the API can't backdate a join.
  await getClient().query(
    `UPDATE nths_group_members SET joined_at = NOW() - INTERVAL '90 days'
      WHERE nths_group_id = $1 AND user_id = $2`,
    [chapter.id, userId]
  )
  const sessionId = await createEndedSession(await createStudent(), userId)
  // The app times sessions by the clock and counts the minutes in a later job.
  await getClient().query(
    `UPDATE sessions
        SET volunteer_joined_at = NOW() - make_interval(days => $2),
            ended_at = NOW() - make_interval(days => $2) + $3 * INTERVAL '1 minute',
            time_tutored = $3 * 60000
      WHERE id = $1`,
    [sessionId, daysAgo, minutes]
  )
}

function checklistUrl(chapter: Chapter, task = '') {
  return `/api/nths-groups/${chapter.id}/checklist${task && `/${task}`}`
}

export async function checklistOf(
  chapter: Chapter,
  admin = chapter.president
): Promise<Record<string, string>> {
  const { body } = await signedInAs(admin)
    .get(checklistUrl(chapter))
    .expect(200)
  return Object.fromEntries(
    body.checklist.sections
      .flatMap((section: { items: object[] }) => section.items)
      .map((item: { key: string; status: string }) => [item.key, item.status])
  )
}

export function markTask(chapter: Chapter, task: string, status?: string) {
  return signedInAs(chapter.president).put(checklistUrl(chapter, task), {
    status,
  })
}
