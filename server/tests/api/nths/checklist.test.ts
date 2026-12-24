import { beforeEach, describe, expect, test } from 'vitest'
import { signedInAs } from '../app'
import { addMember, checklistOf, foundChapter, markTask } from './chapters'
import { setUpNthsApi } from './sheets'

beforeEach(setUpNthsApi)

describe('the president checklist', () => {
  test('starts incomplete and leaves out retired tasks', async () => {
    expect(await checklistOf(await foundChapter())).toEqual({
      'complete-president-orientation': 'incomplete',
      'name-your-chapter': 'incomplete',
      'read-the-guide': 'incomplete',
      'plan-first-meeting': 'incomplete',
      'three-members-tutoring': 'incomplete',
      'text-five-friends-or-peers': 'incomplete',
    })
  })

  test('a task can be completed, skipped and reopened', async () => {
    const chapter = await foundChapter()
    for (const status of ['complete', 'skipped', 'incomplete']) {
      await markTask(chapter, 'text-five-friends-or-peers', status).expect(200)
      expect((await checklistOf(chapter))['text-five-friends-or-peers']).toBe(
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
    ['skipping the name before it has one', 'name-your-chapter', 'skipped'],
    ['three members with only one', 'three-members-tutoring', 'complete'],
    ['an unknown status', 'text-five-friends-or-peers', 'checked'],
    ['no status', 'text-five-friends-or-peers', undefined],
  ])('refuses %s', async (_name, item, status) => {
    await markTask(await foundChapter(), item, status).expect(422)
  })

  test('naming the chapter completes that task', async () => {
    const chapter = await foundChapter()
    await signedInAs(chapter.president)
      .put(`/api/nths-groups/${chapter.id}`, {
        name: `Named ${chapter.inviteCode}`,
      })
      .expect(200)
    expect((await checklistOf(chapter))['name-your-chapter']).toBe('complete')
  })

  test('the three-member task completes on its own at three', async () => {
    const chapter = await foundChapter()
    await addMember(chapter)
    expect((await checklistOf(chapter))['three-members-tutoring']).toBe(
      'incomplete'
    )

    await addMember(chapter)
    expect((await checklistOf(chapter))['three-members-tutoring']).toBe(
      'complete'
    )
  })
})
