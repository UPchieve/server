import { beforeEach, describe, expect, test } from 'vitest'
import { signedInAs } from '../app'
import { addMember, Chapter, foundChapter } from './chapters'
import { setUpNthsApi } from './sheets'

beforeEach(setUpNthsApi)

describe('the president checklist', () => {
  const checklistUrl = (chapter: Chapter, item = '') =>
    `/api/nths-groups/${chapter.id}/checklist${item && `/${item}`}`

  async function statuses(chapter: Chapter) {
    const { body } = await signedInAs(chapter.president)
      .get(checklistUrl(chapter))
      .expect(200)
    return Object.fromEntries(
      body.checklist.sections
        .flatMap((section: { items: object[] }) => section.items)
        .map((item: { key: string; status: string }) => [item.key, item.status])
    )
  }

  function mark(chapter: Chapter, item: string, status?: string) {
    return signedInAs(chapter.president).put(checklistUrl(chapter, item), {
      status,
    })
  }

  test('starts incomplete and leaves out retired tasks', async () => {
    expect(await statuses(await foundChapter())).toEqual({
      'complete-president-orientation': 'incomplete',
      'name-your-chapter': 'incomplete',
      'three-members-tutoring': 'incomplete',
      'read-the-guide': 'incomplete',
      'text-five-friends-or-peers': 'incomplete',
    })
  })

  test('a task can be completed, skipped and reopened', async () => {
    const chapter = await foundChapter()
    for (const status of ['complete', 'skipped', 'incomplete']) {
      await mark(chapter, 'text-five-friends-or-peers', status).expect(200)
      expect((await statuses(chapter))['text-five-friends-or-peers']).toBe(
        status
      )
    }
  })

  test.each([
    ['an unknown task', 'no-such-task', 'complete'],
    ['skipping a required task', 'complete-president-orientation', 'skipped'],
    ['checking a task that is only for reading', 'read-the-guide', 'complete'],
    [
      'naming the chapter before it has a name',
      'name-your-chapter',
      'complete',
    ],
    ['three members with only one', 'three-members-tutoring', 'complete'],
  ])('refuses %s', async (_name, item, status) => {
    await mark(await foundChapter(), item, status).expect(422)
  })

  test('naming the chapter completes that task', async () => {
    const chapter = await foundChapter()
    await signedInAs(chapter.president)
      .put(`/api/nths-groups/${chapter.id}`, {
        name: `Named ${chapter.inviteCode}`,
      })
      .expect(200)
    expect((await statuses(chapter))['name-your-chapter']).toBe('complete')
  })

  test('the three-member task completes on its own at three', async () => {
    const chapter = await foundChapter()
    await addMember(chapter)
    expect((await statuses(chapter))['three-members-tutoring']).toBe(
      'incomplete'
    )

    await addMember(chapter)
    expect((await statuses(chapter))['three-members-tutoring']).toBe('complete')
  })
})
