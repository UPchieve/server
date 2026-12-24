import { vi } from 'vitest'
import { getClient } from '../../../db'
import { Ulid } from '../../../models/pgUtils'
import { VolunteerOccupations } from '../../../models/Volunteer'
import { isNthsChapterRenewalEnabled } from '../../../services/FeatureFlagService'
import { signedInAs } from '../app'
import {
  addAdmin,
  addMember,
  ANSWERS,
  changeMember,
  Chapter,
  chaptersOf,
  foundChapter,
  membershipOf,
} from './chapters'
import { setUpNthsApi } from './sheets'

export const MARCH = '2027-03-10T15:00:00Z'
export const MAY = '2027-05-10T15:00:00Z'
export const AUGUST = '2027-08-12T15:00:00Z'
export const SEPTEMBER = '2027-09-16T15:00:00Z'
export const AFTER_CLOSE_DATE = '2027-10-01T13:00:00Z'
export const NEXT_AUGUST = '2028-08-14T15:00:00Z'

export const EVERY_COMMITMENT = Object.fromEntries(
  Object.entries(ANSWERS)
    .filter(([, answer]) => answer === true)
    .map(([key]) => [key, true])
)

type People = Record<string, Ulid>

export function setUpRenewal() {
  setUpNthsApi()
  vi.mocked(isNthsChapterRenewalEnabled).mockResolvedValue(true)
}

/** Undo with `vi.useRealTimers()`. */
export function setToday(moment: string) {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date(moment) })
}

export async function foundRenewingChapter(
  foundedOn = '2027-02-10'
): Promise<Chapter> {
  const chapter = await foundChapter()
  await getClient().query(
    `UPDATE nths_groups SET created_at = $2 WHERE id = $1`,
    [chapter.id, foundedOn]
  )
  return chapter
}

export async function finishHighSchool(userId: Ulid) {
  await signedInAs(userId)
    .put('/api/user', { occupation: [VolunteerOccupations.UNDERGRAD_STUDENT] })
    .expect(200)
}

export async function chapterWithEveryone() {
  const chapter = await foundRenewingChapter()
  const { president } = chapter
  const admin = await addAdmin(chapter)
  const unclearedPresident = await addAdmin(chapter)
  await changeMember(chapter, president, unclearedPresident, {
    title: 'President',
  }).expect(204)
  await finishHighSchool(unclearedPresident)
  const people = {
    president,
    admin,
    member: await addMember(chapter),
    unclearedMember: await addMember(chapter, { onboarded: false }),
    unclearedPresident,
  }
  return { chapter, people }
}

export function accept(chapter: Chapter, userId: Ulid, body: object = {}) {
  return signedInAs(userId).post(
    `/api/nths-groups/${chapter.id}/renewal/accept`,
    { commitments: EVERY_COMMITMENT, ...body }
  )
}

export async function renewalOf(userId: Ulid) {
  return (await chaptersOf(userId))[0].renewal
}

export async function forEachPerson<T>(
  people: People,
  read: (userId: Ulid) => Promise<T>
): Promise<Record<string, T>> {
  const entries = Object.entries(people).map(
    async ([name, userId]) => [name, await read(userId)] as const
  )
  return Object.fromEntries(await Promise.all(entries))
}

export function promptsOf(people: People) {
  return forEachPerson(
    people,
    async (userId) => (await renewalOf(userId)).prompt
  )
}

export async function stateOf(chapter: Chapter, people: People) {
  return {
    memberships: await forEachPerson(people, (userId) =>
      membershipOf(chapter, userId)
    ),
    prompts: await promptsOf(people),
  }
}
