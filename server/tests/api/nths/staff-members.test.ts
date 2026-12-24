import { beforeEach, describe, expect, test } from 'vitest'
import { getUuid, Ulid } from '../../../models/pgUtils'
import { signedInAs } from '../app'
import { deleteAccount } from '../people'
import { ONLY_STAFF, statusForNonStaff } from '../staff-only'
import {
  addAdmin,
  addMember,
  Chapter,
  chaptersOf,
  closeChapter,
  foundChapter,
  leaveChapter,
  membershipOf,
  memberUrl,
  staff,
} from './chapters'
import { setUpNthsApi } from './sheets'

beforeEach(setUpNthsApi)

async function memberPage(chapter: Chapter, userId: Ulid) {
  const { body } = await (await staff())
    .get(memberUrl(chapter, userId))
    .expect(200)
  return body
}

async function changeAsStaff(
  chapter: Chapter,
  userId: Ulid,
  update: object,
  expected = 204
) {
  await (await staff()).put(memberUrl(chapter, userId), update).expect(expected)
}

describe('who can use the staff member page', () => {
  test('only signed-in staff past their second step', async () => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)
    const url = memberUrl(chapter, member)

    expect(await statusForNonStaff((client) => client.get(url))).toEqual(
      ONLY_STAFF
    )
    expect(
      await statusForNonStaff((client) => client.put(url, { role: 'admin' }))
    ).toEqual(ONLY_STAFF)
    await signedInAs(chapter.president).get(url).expect(403)

    expect(await membershipOf(chapter, member)).toMatchObject({
      role: 'member',
    })
  })
})

describe('the member page', () => {
  test('shows who the member is, their chapter and its other current admins', async () => {
    const chapter = await foundChapter()
    const name = `Chapter ${chapter.inviteCode}`
    await signedInAs(chapter.president)
      .put(`/api/nths-groups/${chapter.id}`, { name })
      .expect(200)
    const admin = await addAdmin(chapter)
    const otherAdmin = await addAdmin(chapter)
    await addMember(chapter)
    const formerAdmin = await addAdmin(chapter)
    await leaveChapter(chapter, formerAdmin).expect(204)
    await changeAsStaff(chapter, admin, { title: 'Vice President' })
    const { body: user } = await (await staff())
      .get(`/api/user/${admin}`)
      .expect(200)

    const [{ memberInfo }] = await chaptersOf(admin)

    const page = await memberPage(chapter, admin)

    expect(page.member).toMatchObject({
      userId: admin,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      title: 'Vice President',
      roleName: 'admin',
      joinedAt: memberInfo.joinedAt,
      deactivatedAt: null,
      deleted: false,
      isLastAdmin: false,
    })
    expect(page.chapter).toEqual({ id: chapter.id, name, closedAt: null })
    expect(page.otherAdmins).toHaveLength(2)
    expect(page.otherAdmins).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          userId: chapter.president,
          title: 'President',
        }),
        expect.objectContaining({ userId: otherAdmin, title: null }),
      ])
    )
  })

  test("says when the member is the chapter's last admin", async () => {
    const chapter = await foundChapter()
    await addMember(chapter)
    await leaveChapter(chapter, await addAdmin(chapter)).expect(204)
    const onlyAdmin = await memberPage(chapter, chapter.president)
    expect(onlyAdmin.member.isLastAdmin).toBe(true)
    expect(onlyAdmin.otherAdmins).toEqual([])

    const deletedAdmin = await addAdmin(chapter)
    await deleteAccount(deletedAdmin)
    const besideDeleted = await memberPage(chapter, chapter.president)
    expect(besideDeleted.member.isLastAdmin).toBe(true)
    expect(besideDeleted.otherAdmins).toMatchObject([
      { userId: deletedAdmin, deleted: true },
    ])
  })

  test('opens for a deleted account and says it is deleted', async () => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)
    await deleteAccount(member)

    const page = await memberPage(chapter, member)

    expect(page.member).toMatchObject({
      userId: member,
      deleted: true,
      deactivatedAt: null,
    })
  })

  test('shows members of a closed chapter as leaving when it closed, unless they left before', async () => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)
    const formerMember = await addMember(chapter)
    await leaveChapter(chapter, formerMember).expect(204)
    const before = await memberPage(chapter, formerMember)
    await closeChapter(chapter)

    const page = await memberPage(chapter, member)

    expect(page.chapter.closedAt).toEqual(expect.any(String))
    expect(page.member.deactivatedAt).toBe(page.chapter.closedAt)
    const after = await memberPage(chapter, formerMember)
    expect(after.member.deactivatedAt).toBe(before.member.deactivatedAt)
  })

  test('refuses someone who was never in the chapter, even an admin elsewhere', async () => {
    const chapter = await foundChapter()
    const elsewhere = await foundChapter()
    const client = await staff()

    for (const url of [
      memberUrl(chapter, elsewhere.president),
      memberUrl({ ...chapter, id: getUuid() }, chapter.president),
    ]) {
      await client.get(url).expect(422)
      await client.put(url, { role: 'member' }).expect(422)
    }

    expect(await membershipOf(elsewhere, elsewhere.president)).toMatchObject({
      role: 'admin',
    })
  })
})

describe('what staff can change', () => {
  test.each([
    [
      'take admin from',
      { role: 'member' },
      { role: 'member', title: null, current: true },
    ],
    [
      'remove',
      { isActive: false },
      { role: 'admin', title: 'President', current: false },
    ],
  ])(
    'staff can %s an admin who is the only member',
    async (_change, update, after) => {
      const chapter = await foundChapter()

      await changeAsStaff(chapter, chapter.president, update)

      expect(await membershipOf(chapter, chapter.president)).toEqual(after)
    }
  )

  test('staff can remove a deleted account', async () => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)
    await deleteAccount(member)

    await changeAsStaff(chapter, member, { isActive: false })

    expect(await membershipOf(chapter, member)).toMatchObject({
      current: false,
    })
  })

  test.each([
    [
      'making someone President',
      { role: 'admin', title: 'President' },
      { role: 'admin', title: 'President', current: true },
    ],
    [
      'removing someone',
      { isActive: false },
      { role: 'member', title: null, current: false },
    ],
  ])('%s leaves everyone else as they were', async (_change, update, after) => {
    const chapter = await foundChapter()
    const admin = await addAdmin(chapter)
    await changeAsStaff(chapter, admin, { title: 'Vice President' })
    const member = await addMember(chapter)
    const target = await addMember(chapter)

    await changeAsStaff(chapter, target, update)

    expect({
      target: await membershipOf(chapter, target),
      president: await membershipOf(chapter, chapter.president),
      admin: await membershipOf(chapter, admin),
      member: await membershipOf(chapter, member),
    }).toEqual({
      target: after,
      president: { role: 'admin', title: 'President', current: true },
      admin: { role: 'admin', title: 'Vice President', current: true },
      member: { role: 'member', title: null, current: true },
    })
  })

  test('even staff cannot make a deleted account or someone who left an admin', async () => {
    const chapter = await foundChapter()
    const deleted = await addMember(chapter)
    await deleteAccount(deleted)
    const former = await addMember(chapter)
    await leaveChapter(chapter, former).expect(204)

    await changeAsStaff(chapter, deleted, { role: 'admin' }, 422)
    await changeAsStaff(chapter, former, { role: 'admin' }, 422)

    expect(await membershipOf(chapter, deleted)).toMatchObject({
      role: 'member',
    })
    expect(await membershipOf(chapter, former)).toMatchObject({
      role: 'member',
    })
  })
})
