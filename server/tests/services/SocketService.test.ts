import { describe, test, expect, beforeEach, afterEach, vi } from 'vitest'
import type { Server, Socket } from 'socket.io'
import * as cache from '../../cache'
import {
  getUnfulfilledSessions,
  getVolunteersInSessions,
  UnfulfilledSessions,
} from '../../models/Session/queries'
import { getVolunteersSharingOnlineStatus } from '../../models/Volunteer/queries'
import { isVolunteersShareOnlineStatusEnabled } from '../../services/FeatureFlagService'
import type { UserContactInfo } from '../../models/User'
import {
  ensureCanJoinSession,
  getCurrentSessionById,
} from '../../services/SessionService'
import * as SessionHoldsService from '../../services/SessionHoldsService'
import type SocketService from '../../services/SocketService'
import { saveEmptyOfferHistory } from '../../services/SessionOfferService/offer-store'
import { redisClient } from '../../services/RedisService'
import { buildCurrentSession } from '../mocks/generate'

vi.mock(import('../../cache'), () => ({ hgetall: vi.fn() }))
vi.mock<{
  default: Pick<typeof import('../../logger').default, 'error' | 'info'>
}>(import('../../logger'), () => ({
  default: { error: vi.fn(), info: vi.fn() },
}))
vi.mock(import('../../models/Session/queries'), () => ({
  getUnfulfilledSessions: vi.fn(),
  getVolunteersInSessions: vi.fn(),
}))
vi.mock(import('../../models/Volunteer/queries'), () => ({
  getVolunteersSharingOnlineStatus: vi.fn(),
}))
vi.mock(import('../../services/FeatureFlagService'), () => ({
  isVolunteersShareOnlineStatusEnabled: vi.fn(),
}))
vi.mock(import('../../services/SessionService'), () => ({
  ensureCanJoinSession: vi.fn(),
  getCurrentSessionById: vi.fn(),
  addVolunteerPublicProfileStatsTo: vi.fn(),
}))
vi.mock(import('../../services/SessionHoldsService'), () => ({
  getEligibleOnlineCoaches: vi.fn(),
  attachHoldData: vi.fn(),
}))

const mockedGetUnfulfilledSessions = vi.mocked(getUnfulfilledSessions)
const mockedGetCurrentSessionById = vi.mocked(getCurrentSessionById)
const mockedGetVolunteersInSessions = vi.mocked(getVolunteersInSessions)
const mockedGetVolunteersSharingOnlineStatus = vi.mocked(
  getVolunteersSharingOnlineStatus
)
const mockedIsVolunteersShareOnlineStatusEnabled = vi.mocked(
  isVolunteersShareOnlineStatusEnabled
)
const mockedCache = vi.mocked(cache)
const mockedSessionHolds = vi.mocked(SessionHoldsService)

// Keep in sync with SocketService's SESSION_LIST_DEBOUNCE_MS.
const DEBOUNCE_MS = 250

describe('SocketService session list broadcasts', () => {
  const session = buildCurrentSession()
  const sessions: UnfulfilledSessions[] = [
    {
      id: session.id,
      _id: session.id,
      student: {
        id: session.student.id,
        firstname: session.student.firstName,
        isTestUser: false,
        isShadowBanned: false,
      },
      subTopic: session.subTopic,
      createdAt: session.createdAt,
      type: session.type,
      subjectDisplayName: session.subjectDisplayName,
      isExclusive: false,
    },
  ]
  const sessionsWithHolds = sessions.map((s) => ({
    ...s,
    subject: s.subTopic,
    studentId: s.student.id,
    holds: [],
  }))
  const participants = { timeout: vi.fn(), emit: vi.fn() }
  const volunteers = { emit: vi.fn() }
  const io = { in: vi.fn(), to: vi.fn() }
  let service: SocketService

  beforeEach(async () => {
    vi.resetAllMocks()
    vi.useFakeTimers()
    mockedGetCurrentSessionById.mockResolvedValue(session)
    mockedGetUnfulfilledSessions.mockResolvedValue(sessions)
    mockedCache.hgetall.mockResolvedValue({})
    mockedSessionHolds.getEligibleOnlineCoaches.mockResolvedValue([])
    mockedSessionHolds.attachHoldData.mockImplementation(
      async (s: Parameters<typeof SessionHoldsService.attachHoldData>[0]) => ({
        ...s,
        holds: [],
      })
    )
    io.to.mockReturnValue({ emit: vi.fn() })
    participants.timeout.mockReturnThis()
    io.in.mockImplementation((room: string | string[]) =>
      room === 'volunteers' ? volunteers : participants
    )

    vi.resetModules()
    const { default: SocketService } = (await import(
      '../../services/SocketService'
    )) as typeof import('../../services/SocketService')
    service = SocketService.getInstance(io as unknown as Server)
  })

  afterEach(async () => {
    vi.clearAllTimers()
    vi.useRealTimers()
    await redisClient.flushall()
  })

  test('debounces a burst of changes into one list broadcast', async () => {
    // Three changes 100ms apart, so each one lands inside the previous
    // change's 250ms debounce window: t=0ms, t=100ms, t=200ms.
    for (let change = 0; change < 3; change++) {
      if (change > 0) await vi.advanceTimersByTimeAsync(100)
      await service.emitSessionChange(session.id)
    }

    // Every change restarts the window, so the broadcast is due 250ms after
    // the *last* change (t=450ms), not the first (t=250ms). Stopping 1ms short
    // proves the earlier changes did not each trigger their own broadcast.
    await vi.advanceTimersByTimeAsync(DEBOUNCE_MS - 1)
    expect(mockedGetUnfulfilledSessions).not.toHaveBeenCalled()
    expect(volunteers.emit).not.toHaveBeenCalled()

    // Crossing the trailing edge collapses all three changes into a single
    // db read and a single broadcast to the volunteers room.
    await vi.advanceTimersByTimeAsync(1)
    expect(mockedGetUnfulfilledSessions).toHaveBeenCalledTimes(1)
    expect(volunteers.emit).toHaveBeenCalledTimes(1)
    expect(volunteers.emit).toHaveBeenCalledWith('sessions', sessionsWithHolds)
  })

  // Deferring the broadcast lets two refreshes overlap, so a slow older run
  // must not clobber the list a newer run already sent.
  test('discards a slow older refresh once a newer list has emitted', async () => {
    const olderQuery = Promise.withResolvers<UnfulfilledSessions[]>()
    mockedGetUnfulfilledSessions
      .mockReturnValueOnce(olderQuery.promise)
      .mockResolvedValueOnce([])

    // The older refresh fires on schedule but hangs on its db read, so
    // nothing has reached the volunteers room yet.
    await service.emitSessionChange(session.id)
    await vi.advanceTimersByTimeAsync(DEBOUNCE_MS)
    expect(volunteers.emit).not.toHaveBeenCalled()

    // The newer refresh resolves first and wins the room.
    await service.emitSessionChange(session.id)
    await vi.advanceTimersByTimeAsync(DEBOUNCE_MS)
    expect(volunteers.emit).toHaveBeenCalledTimes(1)
    expect(volunteers.emit).toHaveBeenCalledWith('sessions', [])

    // The stale older refresh finally resolves and must be dropped rather
    // than overwrite the fresher list volunteers already received.
    olderQuery.resolve(sessions)
    await vi.advanceTimersByTimeAsync(0)
    expect(volunteers.emit).toHaveBeenCalledTimes(1)
  })

  test('sends a translation to everyone in its session', () => {
    const translation = {
      sessionId: session.id,
      user: session.student.id,
      contents: 'hola',
      translation: 'hello',
      outcome: 'translated' as const,
    }
    service.emitSessionTranslation(translation)

    expect(io.in).toHaveBeenCalledWith(`sessions-${session.id}`)
    expect(participants.emit).toHaveBeenCalledWith(
      'sessionTranslation',
      translation
    )
  })

  test('leaves out sessions that are being offered', async () => {
    await saveEmptyOfferHistory({
      id: session.id,
      subject: session.subject,
      subjectDisplayName: session.subjectDisplayName,
      topic: session.topic,
      studentFirstName: session.student.firstName,
    })

    await service.emitSessionChange(session.id)
    await vi.advanceTimersByTimeAsync(DEBOUNCE_MS)

    expect(volunteers.emit).toHaveBeenCalledWith('sessions', [])
  })
})

describe('SocketService.joinSession', () => {
  const user = { id: 'user-id' } as UserContactInfo
  let service: SocketService
  let refusal: Error

  beforeEach(async () => {
    vi.resetAllMocks()
    vi.resetModules()
    const { default: SocketService } = (await import(
      '../../services/SocketService'
    )) as typeof import('../../services/SocketService')
    const { SessionJoinError } = (await import(
      '../../models/Errors'
    )) as typeof import('../../models/Errors')
    service = SocketService.getInstance({} as Server)
    refusal = new SessionJoinError({ message: 'Session has ended' })
  })

  test.each([
    ['refused while holding the same session', true, 'session-a', undefined],
    ['refused while holding another session', true, 'session-b', 'session-b'],
    [
      'failed transiently while holding the same session',
      false,
      'session-a',
      'session-a',
    ],
  ])('on a join that is %s', async (_, isRefusal, current, expected) => {
    vi.mocked(ensureCanJoinSession).mockRejectedValue(
      isRefusal ? refusal : new Error('db down')
    )
    const socket = { data: { sessionId: current }, leave: vi.fn() }

    await expect(
      service.joinSession(socket as unknown as Socket, user, 'session-a')
    ).rejects.toThrow()

    expect(socket.leave.mock.calls).toEqual(
      isRefusal ? [['sessions-session-a']] : []
    )
    expect(socket.data.sessionId).toBe(expected)
  })
})

describe('SocketService coach statuses', () => {
  const statusRoom = { emit: vi.fn() }
  const presence = { timeout: vi.fn(), fetchSockets: vi.fn() }
  const io = { in: vi.fn(), to: vi.fn() }
  let service: SocketService

  function connectedSocket(userId: string) {
    return { rooms: new Set([userId]) }
  }

  beforeEach(async () => {
    vi.resetAllMocks()
    io.to.mockReturnValue(statusRoom)
    io.in.mockReturnValue(presence)
    presence.timeout.mockReturnThis()
    presence.fetchSockets.mockResolvedValue([])
    mockedGetVolunteersInSessions.mockResolvedValue([])
    mockedGetVolunteersSharingOnlineStatus.mockResolvedValue([])
    mockedIsVolunteersShareOnlineStatusEnabled.mockResolvedValue(true)

    vi.resetModules()
    const { default: SocketService } = (await import(
      '../../services/SocketService'
    )) as typeof import('../../services/SocketService')
    service = SocketService.getInstance(io as unknown as Server)
  })

  describe('getVolunteerStatuses', () => {
    test('only reports coaches who share their online status', async () => {
      mockedGetVolunteersSharingOnlineStatus.mockResolvedValue([
        'online-coach',
        'busy-coach',
        'offline-coach',
      ])
      mockedGetVolunteersInSessions.mockResolvedValue([
        'busy-coach',
        'private-busy-coach',
      ])
      presence.fetchSockets.mockResolvedValue([
        connectedSocket('online-coach'),
        connectedSocket('private-online-coach'),
      ])

      const statuses = await service.getVolunteerStatuses([
        'online-coach',
        'busy-coach',
        'offline-coach',
        'private-online-coach',
        'private-busy-coach',
      ])

      // Coaches who haven't opted in are left out, not shown as offline
      expect(statuses).toEqual({
        'online-coach': 'online',
        'busy-coach': 'in-session',
        'offline-coach': 'offline',
      })
      expect(io.in).toHaveBeenCalledWith([
        'online-coach',
        'busy-coach',
        'offline-coach',
      ])
    })

    test("leaves out coaches who don't have the feature flag on", async () => {
      mockedGetVolunteersSharingOnlineStatus.mockResolvedValue([
        'flag-on-coach',
        'flag-off-coach',
      ])
      mockedIsVolunteersShareOnlineStatusEnabled.mockImplementation(
        async (id) => id === 'flag-on-coach'
      )
      presence.fetchSockets.mockResolvedValue([
        connectedSocket('flag-on-coach'),
        connectedSocket('flag-off-coach'),
      ])

      const statuses = await service.getVolunteerStatuses([
        'flag-on-coach',
        'flag-off-coach',
      ])

      expect(statuses).toEqual({ 'flag-on-coach': 'online' })
    })

    test('reports nothing when no coach shares their online status', async () => {
      presence.fetchSockets.mockResolvedValue([connectedSocket('coach')])

      await expect(service.getVolunteerStatuses(['coach'])).resolves.toEqual({})
      expect(presence.fetchSockets).not.toHaveBeenCalled()
    })
  })

  describe('notifyVolunteerPresenceStatusChanged', () => {
    test('pings students watching a coach who shares their status', async () => {
      mockedGetVolunteersSharingOnlineStatus.mockResolvedValue(['coach'])

      await service.notifyVolunteerPresenceStatusChanged('coach')

      expect(io.to).toHaveBeenCalledWith('coach-status:coach')
      expect(statusRoom.emit).toHaveBeenCalledWith('coaches:status-changed')
    })

    test("doesn't ping for a coach who hasn't shared their status", async () => {
      await service.notifyVolunteerPresenceStatusChanged('coach')

      expect(statusRoom.emit).not.toHaveBeenCalled()
    })

    test("doesn't ping or reject when the sharing lookup fails", async () => {
      mockedGetVolunteersSharingOnlineStatus.mockRejectedValue(
        new Error('db down')
      )

      await expect(
        service.notifyVolunteerPresenceStatusChanged('coach')
      ).resolves.toBeUndefined()
      expect(statusRoom.emit).not.toHaveBeenCalled()
    })
  })
})
