import * as NTHSGroupsRepo from '../../models/NTHSGroups'
import * as NTHSService from '../../services/NTHSGroupsService'
import QueueService from '../../services/QueueService'
import * as db from '../../db'
import logger from '../../logger'
import { getDbUlid } from '../../models/pgUtils'
import { describe, test, it, expect, beforeEach, afterEach, vi } from 'vitest'

vi.mock(import('../../db'))
vi.mock(import('../../models/NTHSGroups'))
vi.mock(import('../../services/QueueService'))
vi.mock(import('../../logger'))

const mockedLogger = vi.mocked(logger)
const mockedNTHSRepo = vi.mocked(NTHSGroupsRepo)

const transactionClient = {} as db.TransactionClient

beforeEach(() => {
  vi.resetAllMocks()

  vi.mocked(db.runInTransaction).mockImplementation((callback) => {
    return callback(transactionClient)
  })
})

describe('getChapterRoster', () => {
  const groupId = getDbUlid()
  // A Monday.
  const at = new Date('2027-02-01T12:00:00.000Z')

  it.each([
    {
      day: 'a Monday at midnight',
      at: '2027-02-01T00:00:00.000Z',
      weekStartsAt: '2027-02-01T00:00:00.000Z',
      lastTwoWeeksStartsAt: '2027-01-25T00:00:00.000Z',
      monthStartsAt: '2027-02-01T00:00:00.000Z',
    },
    {
      day: 'a Thursday, the last instant of a year',
      at: '2026-12-31T23:59:59.999Z',
      weekStartsAt: '2026-12-28T00:00:00.000Z',
      lastTwoWeeksStartsAt: '2026-12-21T00:00:00.000Z',
      monthStartsAt: '2026-12-01T00:00:00.000Z',
    },
    {
      day: 'a Sunday whose week began last month',
      at: '2027-01-03T23:59:59.999Z',
      weekStartsAt: '2026-12-28T00:00:00.000Z',
      lastTwoWeeksStartsAt: '2026-12-21T00:00:00.000Z',
      monthStartsAt: '2027-01-01T00:00:00.000Z',
    },
  ])(
    'falls back to UTC period starts on $day',
    async ({ at, weekStartsAt, lastTwoWeeksStartsAt, monthStartsAt }) => {
      mockedNTHSRepo.getNthsChapterRoster.mockResolvedValue([])

      await NTHSService.getChapterRoster(groupId, new Date(at))

      expect(mockedNTHSRepo.getNthsChapterRoster).toHaveBeenCalledWith(
        groupId,
        expect.any(Date),
        expect.any(Date),
        {
          weekStartsAt: new Date(weekStartsAt),
          lastTwoWeeksStartsAt: new Date(lastTwoWeeksStartsAt),
          monthStartsAt: new Date(monthStartsAt),
        },
        new Date(at),
        undefined,
        undefined
      )
    }
  )

  it('uses each period start it is given and falls back only for the missing ones', async () => {
    mockedNTHSRepo.getNthsChapterRoster.mockResolvedValue([])
    const weekStartsAt = new Date('2027-02-01T05:00:00.000Z')
    const monthStartsAt = new Date('2027-01-01T05:00:00.000Z')

    await NTHSService.getChapterRoster(groupId, at, {
      weekStartsAt,
      monthStartsAt,
    })

    expect(mockedNTHSRepo.getNthsChapterRoster).toHaveBeenCalledWith(
      groupId,
      expect.any(Date),
      expect.any(Date),
      {
        weekStartsAt,
        lastTwoWeeksStartsAt: new Date('2027-01-25T00:00:00.000Z'),
        monthStartsAt,
      },
      at,
      undefined,
      undefined
    )
  })
})

describe('closeChapters', () => {
  beforeEach(() => {
    vi.mocked(QueueService.add).mockResolvedValue(undefined as never)
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  test('queues the closed email only for chapters this close closed, and a failed or stalled queue still reports closed', async () => {
    vi.useFakeTimers()
    mockedNTHSRepo.closeGroup.mockImplementation(async (id) => {
      if (id === 'd') {
        throw new Error('boom')
      }
      return !['b', 'x'].includes(id)
    })
    mockedNTHSRepo.getGroupById.mockImplementation(async (id) =>
      id === 'b' ? ({ id } as never) : undefined
    )
    vi.mocked(QueueService.add).mockImplementation(async (_name, _o, data) => {
      const { nthsGroupId } = data as { nthsGroupId: string }
      if (nthsGroupId === 'a') {
        throw new Error('redis down')
      }
      if (nthsGroupId === 'c') {
        await new Promise(() => {})
      }
    })

    const results = await NTHSService.closeChapters(['a', 'b', 'c', 'd', 'x'])
    await vi.advanceTimersByTimeAsync(2000)

    expect(results.map(({ status }) => status)).toEqual([
      'closed',
      'alreadyClosed',
      'closed',
      'failed',
      'notFound',
    ])
    expect(
      vi.mocked(QueueService.add).mock.calls.map(([, , data]) => data)
    ).toEqual([{ nthsGroupId: 'a' }, { nthsGroupId: 'c' }])
    expect(vi.mocked(QueueService.add).mock.calls[0][1]).toEqual(
      expect.objectContaining({ attempts: 3 })
    )
    expect(mockedLogger.error).toHaveBeenCalledWith(
      'Failed to queue NTHS staff close email',
      { groupId: 'a', err: new Error('redis down') }
    )
    expect(mockedLogger.error).toHaveBeenCalledWith(
      expect.stringContaining('group c'),
      expect.objectContaining({ err: 'Time limit reached' })
    )
  })
})
