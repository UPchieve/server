import { beforeEach, describe, expect, test, vi } from 'vitest'
import { VolunteerOccupations } from '../../../models/Volunteer'
import { Ulid } from '../../../models/pgUtils'
import QueueService from '../../../services/QueueService'
import { setUpApi, signedInAs, signedOut } from '../app'
import { createCoach, deleteAccount } from '../people'
import {
  addAdmin,
  addMember,
  changeMember,
  Chapter,
  foundChapter,
  joinByInvite,
  leaveChapter,
  membershipOf,
  memberUrl,
  removeMember,
  staff,
} from './chapters'

const CURRENT_MEMBER = { role: 'member', title: null, current: true }

beforeEach(setUpApi)

function changeAsPresident(chapter: Chapter, member: Ulid, update: object) {
  return changeMember(chapter, chapter.president, member, update)
}

describe('who can change a member', () => {
  test('nobody but a current admin of that chapter', async () => {
    const chapter = await foundChapter()
    const target = await addMember(chapter)
    const boardMember = await addMember(chapter)
    await changeAsPresident(chapter, boardMember, {
      title: 'Executive Board Member',
    }).expect(204)
    const formerAdmin = await addAdmin(chapter)
    await leaveChapter(chapter, formerAdmin).expect(204)
    const elsewhere = await foundChapter()

    for (const caller of [boardMember, formerAdmin, elsewhere.president]) {
      await changeMember(chapter, caller, target, { role: 'admin' }).expect(403)
    }
    await signedOut
      .put(`/api/nths-groups/${chapter.id}/members/${target}`, {
        role: 'admin',
      })
      .expect(401)

    expect(await membershipOf(chapter, target)).toEqual(CURRENT_MEMBER)
  })

  test('an admin cannot change a member of another chapter through their own', async () => {
    const chapter = await foundChapter()
    const elsewhere = await foundChapter()
    const target = await addMember(elsewhere)

    await changeAsPresident(chapter, target, { isActive: false }).expect(422)

    expect(await membershipOf(elsewhere, target)).toEqual(CURRENT_MEMBER)
  })
})

test('a malformed member or chapter id is refused', async () => {
  const chapter = await foundChapter()
  const president = signedInAs(chapter.president)

  await president
    .put(`/api/nths-groups/${chapter.id}/members/not-an-id`, { role: 'admin' })
    .expect(422)
  await president.delete('/api/nths-groups/not-an-id/leave').expect(422)
})

describe('roles and titles', () => {
  test.each(['President', 'Vice President', 'Executive Board Member'])(
    'someone can be made an admin and %s at once, beside the current president',
    async (title) => {
      const chapter = await foundChapter()
      const member = await addMember(chapter)

      await changeAsPresident(chapter, member, {
        role: 'admin',
        title,
      }).expect(204)

      expect(await membershipOf(chapter, member)).toEqual({
        role: 'admin',
        title,
        current: true,
      })
      expect(await membershipOf(chapter, chapter.president)).toEqual({
        role: 'admin',
        title: 'President',
        current: true,
      })
    }
  )

  test('a title stays when only the role changes, and can be cleared', async () => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)
    const title = 'Executive Board Member'
    await changeAsPresident(chapter, member, { title }).expect(204)

    await changeAsPresident(chapter, member, { role: 'admin' }).expect(204)
    expect(await membershipOf(chapter, member)).toMatchObject({ title })

    await changeAsPresident(chapter, member, { title: null }).expect(204)
    expect(await membershipOf(chapter, member)).toMatchObject({
      role: 'admin',
      title: null,
    })
  })

  test('an admin cannot be demoted into a leadership title', async () => {
    const chapter = await foundChapter()
    const admin = await addAdmin(chapter)

    for (const title of ['President', 'Vice President']) {
      await changeAsPresident(chapter, admin, { role: 'member', title }).expect(
        422
      )
    }

    expect(await membershipOf(chapter, admin)).toEqual({
      role: 'admin',
      title: null,
      current: true,
    })
  })

  test.each([
    ['President', 'admin'],
    ['Vice President', 'admin'],
    ['Executive Board Member', 'admin'],
    ['Executive Board Member', 'member'],
  ])('%s can be held by someone who is %s', async (title, role) => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)
    await changeAsPresident(chapter, member, { role }).expect(204)

    await changeAsPresident(chapter, member, { title }).expect(204)

    expect(await membershipOf(chapter, member)).toEqual({
      role,
      title,
      current: true,
    })
  })

  test.each([
    ['the president title without the admin role', { title: 'President' }],
    [
      'the vice president title without the admin role',
      { title: 'Vice President' },
    ],
    ['a title that is not on the list', { title: 'Treasurer' }],
    ['a role that does not exist', { role: 'owner' }],
    ['bringing back someone who never left', { isActive: true }],
    ['a removal that also sets a role', { isActive: false, role: 'admin' }],
    ['a removal that also sets a title', { isActive: false, title: null }],
  ])('refuses %s', async (_what, update) => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)

    await changeAsPresident(chapter, member, update).expect(422)

    expect(await membershipOf(chapter, member)).toEqual(CURRENT_MEMBER)
  })

  test.each([
    ['President', null],
    ['Vice President', null],
    ['Executive Board Member', 'Executive Board Member'],
  ])('losing the admin role turns %s into %s', async (title, after) => {
    const chapter = await foundChapter()
    const admin = await addAdmin(chapter)
    await changeAsPresident(chapter, admin, { title }).expect(204)

    await changeAsPresident(chapter, admin, { role: 'member' }).expect(204)

    expect(await membershipOf(chapter, admin)).toEqual({
      role: 'member',
      title: after,
      current: true,
    })
  })

  test('an admin can change their own title', async () => {
    const chapter = await foundChapter()

    await changeAsPresident(chapter, chapter.president, {
      title: 'Vice President',
    }).expect(204)

    expect(await membershipOf(chapter, chapter.president)).toMatchObject({
      title: 'Vice President',
    })
  })

  test('someone who left cannot be brought back or given a role or title', async () => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)
    await leaveChapter(chapter, member).expect(204)

    for (const update of [
      { isActive: true },
      { role: 'admin' },
      { title: 'Executive Board Member' },
    ]) {
      await changeAsPresident(chapter, member, update).expect(422)
    }

    expect(await membershipOf(chapter, member)).toEqual({
      ...CURRENT_MEMBER,
      current: false,
    })
  })

  test('a deleted account can be removed but not given the admin role or a title', async () => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)
    await deleteAccount(member)

    await changeAsPresident(chapter, member, { role: 'admin' }).expect(422)
    await changeAsPresident(chapter, member, {
      title: 'Executive Board Member',
    }).expect(422)
    expect(await membershipOf(chapter, member)).toEqual(CURRENT_MEMBER)

    await removeMember(chapter, member).expect(204)
    expect(await membershipOf(chapter, member)).toMatchObject({
      current: false,
    })
  })
})

test('joining, a new title, leaving and being removed each update their email contact', async () => {
  const chapter = await foundChapter()
  const [leaver, removed] = [await createCoach(), await createCoach()]
  const updatesDuring = async (
    userId: Ulid,
    change: () => PromiseLike<unknown>
  ) => {
    vi.mocked(QueueService.add).mockClear()
    await change()
    return vi
      .mocked(QueueService.add)
      .mock.calls.filter(
        ([job, , data]) =>
          job === 'SyncSendGridContact' &&
          Object.values(data as object).includes(userId)
      ).length
  }

  expect(
    await updatesDuring(leaver, () => joinByInvite(leaver, chapter.inviteCode))
  ).toBe(1)
  expect(
    await updatesDuring(leaver, () =>
      changeAsPresident(chapter, leaver, { title: 'Executive Board Member' })
    )
  ).toBe(1)
  expect(await updatesDuring(leaver, () => leaveChapter(chapter, leaver))).toBe(
    1
  )
  await joinByInvite(removed, chapter.inviteCode)
  expect(
    await updatesDuring(removed, () => removeMember(chapter, removed))
  ).toBe(1)
})

describe('leaving and being removed', () => {
  async function departureOf(chapter: Chapter, member: Ulid) {
    const { body } = await (await staff())
      .get(memberUrl(chapter, member))
      .expect(200)
    return body.member.deactivatedAt
  }

  test('a removed member loses access, and removing them again is harmless', async () => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)
    const actions = `/api/nths-groups/${chapter.id}/actions`
    await signedInAs(member).get(actions).expect(200)

    await removeMember(chapter, member).expect(204)
    const removedAt = await departureOf(chapter, member)
    await removeMember(chapter, member).expect(204)
    expect(await departureOf(chapter, member)).toBe(removedAt)

    await signedInAs(member).get(actions).expect(403)
    expect(await membershipOf(chapter, member)).toMatchObject({
      current: false,
    })
  })

  test('the last admin can step down while another member remains', async () => {
    const chapter = await foundChapter()
    await addMember(chapter)

    await changeAsPresident(chapter, chapter.president, {
      role: 'member',
    }).expect(204)

    expect(await membershipOf(chapter, chapter.president)).toEqual(
      CURRENT_MEMBER
    )
  })

  test('the last admin can leave while another member remains', async () => {
    const chapter = await foundChapter()
    await addMember(chapter)

    await leaveChapter(chapter, chapter.president).expect(204)

    expect(await membershipOf(chapter, chapter.president)).toMatchObject({
      current: false,
    })
  })

  test.each([
    ['nobody else', async () => {}],
    [
      'only a deleted account',
      async (chapter: Chapter) => deleteAccount(await addMember(chapter)),
    ],
    [
      'only someone who left',
      async (chapter: Chapter) => {
        await leaveChapter(chapter, await addMember(chapter)).expect(204)
      },
    ],
  ])(
    'the last admin cannot step down, be removed or leave with %s in the chapter',
    async (_who, addOthers) => {
      const chapter = await foundChapter()
      const { president } = chapter
      await addOthers(chapter)

      await changeAsPresident(chapter, president, { role: 'member' }).expect(
        422
      )
      await removeMember(chapter, president).expect(422)
      await leaveChapter(chapter, president).expect(422)

      expect(await membershipOf(chapter, president)).toEqual({
        role: 'admin',
        title: 'President',
        current: true,
      })
    }
  )

  test('an only member who is no longer a high school student can leave', async () => {
    const chapter = await foundChapter()
    await signedInAs(chapter.president)
      .put('/api/user', {
        occupation: [VolunteerOccupations.UNDERGRAD_STUDENT],
      })
      .expect(200)

    await leaveChapter(chapter, chapter.president).expect(204)

    expect(await membershipOf(chapter, chapter.president)).toMatchObject({
      current: false,
    })
  })

  test('leaving takes a signed-in member of the chapter', async () => {
    const chapter = await foundChapter()

    await signedOut.delete(`/api/nths-groups/${chapter.id}/leave`).expect(401)
    await leaveChapter(chapter, await createCoach()).expect(422)
  })

  test.each([
    ['their profile', 'put', '/api/user'],
    [
      'their background information',
      'post',
      '/api/user/volunteer-approval/background-information',
    ],
  ] as const)(
    'a member who stops being a high school student in %s stays in the chapter',
    async (_where, method, path) => {
      const chapter = await foundChapter()
      const member = await addMember(chapter)
      const occupation = [VolunteerOccupations.UNDERGRAD_STUDENT]

      await signedInAs(member)[method](path, { occupation }).expect(200)

      const { body } = await signedInAs(member).get('/api/user').expect(200)
      expect(body.user.occupation).toEqual(occupation)
      expect(await membershipOf(chapter, member)).toEqual(CURRENT_MEMBER)
    }
  )
})
