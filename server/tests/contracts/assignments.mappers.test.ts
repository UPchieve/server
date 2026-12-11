import { describe, test, expect } from 'vitest'
import { toStudentAssignmentPublic } from '../../contracts/assignments.mappers'

describe('toStudentAssignmentPublic completedSessions', () => {
  test.each([
    [
      'dates',
      {
        volunteerJoinedAt: new Date('2026-03-01T15:00:00.000Z'),
        endedAt: new Date('2026-03-01T15:30:00.000Z'),
        timeTutored: '1800000',
      },
      {
        volunteerJoinedAt: '2026-03-01T15:00:00.000Z',
        endedAt: '2026-03-01T15:30:00.000Z',
        timeTutored: '1800000',
      },
    ],
    [
      'no dates',
      { timeTutored: '1800000' },
      {
        volunteerJoinedAt: undefined,
        endedAt: undefined,
        timeTutored: '1800000',
      },
    ],
  ])('maps a session with %s', (_name, session, expected) => {
    const result = toStudentAssignmentPublic({
      id: '01HZZZZZZZZZZZZZZZZZZZZZZZ',
      assignedAt: new Date('2026-02-01T00:00:00.000Z'),
      isRequired: true,
      completedSessions: [session],
    })
    expect(result.completedSessions).toEqual([expected])
  })

  test('keeps an empty session list', () => {
    const result = toStudentAssignmentPublic({
      id: '01HZZZZZZZZZZZZZZZZZZZZZZZ',
      assignedAt: new Date('2026-02-01T00:00:00.000Z'),
      isRequired: true,
      completedSessions: [],
    })
    expect(result.completedSessions).toEqual([])
  })
})
