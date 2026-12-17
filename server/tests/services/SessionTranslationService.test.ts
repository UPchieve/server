// TODO: Review this test module.

import { describe, test, expect, beforeEach, vi } from 'vitest'
import * as SessionTranslationRepo from '../../models/SessionTranslation'
import * as SessionRepo from '../../models/Session/queries'
import * as FeatureFlagService from '../../services/FeatureFlagService'
import * as SessionTranslationService from '../../services/SessionTranslationService'
import { NotAllowedError } from '../../models/Errors'
import { getUuid } from '../../models/pgUtils'

const mockTranslate = vi.fn()

type TranslateModule = typeof import('@aws-sdk/client-translate')

// A partial fake can't satisfy the SDK's class types, so the constructors keep
// the real parameter types and return only what the service uses.
vi.mock<{
  TranslateClient: new (
    ...args: ConstructorParameters<TranslateModule['TranslateClient']>
  ) => {
    send: (
      ...args: Parameters<
        TranslateModule['TranslateClient']['prototype']['send']
      >
    ) => unknown
  }
  TranslateTextCommand: new (
    ...args: ConstructorParameters<TranslateModule['TranslateTextCommand']>
  ) => unknown
}>(import('@aws-sdk/client-translate'), () => ({
  TranslateClient: vi.fn(function () {
    return { send: (...args: unknown[]) => mockTranslate(...args) }
  }),
  TranslateTextCommand: vi.fn(function (input) {
    return input
  }),
}))
vi.mock(import('../../models/SessionTranslation'))
vi.mock(import('../../models/Session/queries'))
vi.mock(import('../../services/FeatureFlagService'))
vi.mock(import('../../logger'))

const repo = vi.mocked(SessionTranslationRepo)
const flag = vi.mocked(FeatureFlagService.getLanguageTranslationFlag)

const sessionId = getUuid()
const studentId = getUuid()
const volunteerId = getUuid()
const messageId = getUuid()

const undecided = {
  studentId,
  volunteerId,
  studentPreferredLanguage: 'Spanish',
  volunteerSpokenLanguages: [],
  decided: false,
  studentLanguage: undefined,
  volunteerLanguage: undefined,
}

function sessionWithPair(pair?: { student: string; volunteer: string }) {
  repo.getSessionTranslationLanguages.mockResolvedValue({
    ...undecided,
    decided: true,
    studentLanguage: pair?.student,
    volunteerLanguage: pair?.volunteer,
  })
}

const message = (overrides = {}) => ({
  sessionId,
  messageId,
  message: 'hola',
  senderId: studentId,
  ...overrides,
})

beforeEach(() => {
  vi.resetAllMocks()
  flag.mockResolvedValue(true)
  sessionWithPair({ student: 'es', volunteer: 'en' })
  mockTranslate.mockImplementation(
    async ({ SourceLanguageCode, TargetLanguageCode }) => ({
      TranslatedText: `in ${TargetLanguageCode}`,
      SourceLanguageCode:
        SourceLanguageCode === 'auto' ? 'es' : SourceLanguageCode,
    })
  )
})

describe('pickSessionLanguages', () => {
  // TODO: Review test.
  test.each([
    ['Spanish', [], { student: 'es', volunteer: 'en' }],
    ['spanish', [], undefined],
    ['Spanish', ['Klingon'], { student: 'es', volunteer: 'en' }],
    ['Spanish', ['French', 'Spanish'], undefined],
    ['English', [], undefined],
    ['Klingon', ['Klingon'], undefined],
    [undefined, [], undefined],
  ])(
    'pairs a student on %s with a coach who also speaks %j as %j',
    (studentLanguage, volunteerLanguages, pair) => {
      expect(
        SessionTranslationService.pickSessionLanguages(
          studentLanguage,
          volunteerLanguages
        )
      ).toEqual(pair)
    }
  )
})

describe('shouldUseGuardrail', () => {
  // TODO: Review test.
  test.each([
    ['the student', studentId, 'Spanish', true, true],
    ['the coach', volunteerId, 'Spanish', true, false],
    ['a student on English', studentId, 'English', true, false],
    ['a student on an unlisted language', studentId, 'Klingon', true, false],
    ['a student with no language', studentId, undefined, true, false],
    ['a student the flag is off for', studentId, 'Spanish', false, false],
  ])('for %s', async (_, userId, language, isFlagOn, expected) => {
    repo.getSessionTranslationLanguages.mockResolvedValue({
      ...undecided,
      studentPreferredLanguage: language,
    })
    flag.mockResolvedValue(isFlagOn)

    expect(
      await SessionTranslationService.shouldUseGuardrail(sessionId, userId)
    ).toBe(expected)
  })
})

// TODO: Review these tests.
describe('getTranscribeLanguages', () => {
  // TODO: Review test.
  test("gives the student's language, then English", async () => {
    expect(
      await SessionTranslationService.getTranscribeLanguages(sessionId)
    ).toEqual(['es-US', 'en-US'])
  })

  // TODO: Review test.
  test('decides the pair when the call starts before any message', async () => {
    repo.getSessionTranslationLanguages.mockResolvedValue(undecided)

    expect(
      await SessionTranslationService.getTranscribeLanguages(sessionId)
    ).toEqual(['es-US', 'en-US'])
    expect(repo.insertSessionTranslationLanguages).toHaveBeenCalled()
  })

  // TODO: Review test.
  test('gives none for a session with no pair', async () => {
    sessionWithPair(undefined)
    expect(
      await SessionTranslationService.getTranscribeLanguages(sessionId)
    ).toBeUndefined()
  })

  // TODO: Review test.
  test("gives none when the languages can't be read", async () => {
    repo.getSessionTranslationLanguages.mockRejectedValue(new Error('db down'))
    expect(
      await SessionTranslationService.getTranscribeLanguages(sessionId)
    ).toBeUndefined()
  })
})

describe('translateMessage', () => {
  // TODO: Review test.
  test('decides the pair on the first message with a coach', async () => {
    repo.getSessionTranslationLanguages.mockResolvedValue(undecided)

    await SessionTranslationService.translateMessage(message())

    expect(repo.insertSessionTranslationLanguages).toHaveBeenCalledWith({
      sessionId,
      volunteerId,
      studentLanguage: 'es',
      volunteerLanguage: 'en',
    })
  })

  // TODO: Review test.
  test('keeps a decided pair, even with the flag since turned off', async () => {
    flag.mockResolvedValue(false)

    expect(
      await SessionTranslationService.translateMessage(message())
    ).toMatchObject({ translation: 'in en' })
    expect(repo.insertSessionTranslationLanguages).not.toHaveBeenCalled()
  })

  // TODO: Review test.
  test.each([
    ['the flag is off', undecided, false],
    ['no coach has joined', { ...undecided, volunteerId: undefined }, true],
  ])('decides nothing while %s', async (_, row, isFlagOn) => {
    repo.getSessionTranslationLanguages.mockResolvedValue(row)
    flag.mockResolvedValue(isFlagOn)

    expect(
      await SessionTranslationService.translateMessage(message())
    ).toBeUndefined()
    expect(repo.insertSessionTranslationLanguages).not.toHaveBeenCalled()
    expect(mockTranslate).not.toHaveBeenCalled()
  })

  // TODO: Review test.
  test.each([
    [studentId, 'auto', 'es', 'en'],
    [volunteerId, 'en', 'en', 'es'],
  ])(
    "translates what the %s sends into the reader's language and saves it",
    async (senderId, requestedSource, savedSource, target) => {
      expect(
        await SessionTranslationService.translateMessage(message({ senderId }))
      ).toEqual({
        sessionId,
        user: senderId,
        contents: 'hola',
        translation: `in ${target}`,
        outcome: 'translated',
      })
      expect(mockTranslate).toHaveBeenCalledWith({
        Text: 'hola',
        SourceLanguageCode: requestedSource,
        TargetLanguageCode: target,
      })
      expect(repo.insertSessionMessageTranslation).toHaveBeenCalledWith({
        sessionId,
        sessionMessageId: messageId,
        sourceLanguage: savedSource,
        targetLanguage: target,
        translatedText: `in ${target}`,
        outcome: 'translated',
      })
    }
  )

  // TODO: Review test.
  test.each([
    ['a session with no pair', message(), undefined],
    [
      'LaTeX',
      message({ message: 'LATEX:x^2' }),
      { student: 'es', volunteer: 'en' },
    ],
    [
      'speech that moderation masked',
      message({ message: '**** ****', type: 'audio-transcription' as const }),
      { student: 'es', volunteer: 'en' },
    ],
  ])('leaves %s untranslated', async (_, input, pair) => {
    sessionWithPair(pair)
    expect(
      await SessionTranslationService.translateMessage(input)
    ).toBeUndefined()
    expect(mockTranslate).not.toHaveBeenCalled()
  })

  // TODO: Review test.
  test('translates an audio transcript and saves it as one', async () => {
    expect(
      await SessionTranslationService.translateMessage(
        message({ type: 'audio-transcription' as const })
      )
    ).toMatchObject({ contents: 'hola', translation: 'in en' })
    expect(repo.insertSessionMessageTranslation).toHaveBeenCalledWith({
      sessionId,
      audioTranscriptMessageId: messageId,
      sourceLanguage: 'es',
      targetLanguage: 'en',
      translatedText: 'in en',
      outcome: 'translated',
    })
  })

  // TODO: Review test.
  test('saves a failed outcome when Amazon Translate fails', async () => {
    mockTranslate.mockRejectedValue(new Error('down'))
    expect(
      await SessionTranslationService.translateMessage(message())
    ).toMatchObject({ translation: undefined, outcome: 'failed' })
    expect(repo.insertSessionMessageTranslation).toHaveBeenCalledWith(
      expect.objectContaining({ outcome: 'failed' })
    )
  })

  // TODO: Review test.
  test("doesn't stop a message when the languages can't be read", async () => {
    repo.getSessionTranslationLanguages.mockRejectedValue(new Error('db down'))
    expect(
      await SessionTranslationService.translateMessage(message())
    ).toBeUndefined()
  })
})

describe('translateEarlierMessages', () => {
  beforeEach(() => {
    repo.getUntranslatedStudentMessages.mockResolvedValue([
      { id: 'first', senderId: studentId, contents: 'hola' },
      { id: 'math', senderId: studentId, contents: 'LATEX:x^2' },
      { id: 'second', senderId: studentId, contents: 'ayuda' },
    ])
  })

  // TODO: Review test.
  test('translates what the student wrote before the coach joined', async () => {
    repo.getSessionTranslationLanguages.mockResolvedValueOnce(undecided)

    expect(
      await SessionTranslationService.translateEarlierMessages(sessionId)
    ).toEqual(
      ['hola', 'ayuda'].map((contents) => ({
        sessionId,
        user: studentId,
        contents,
        translation: 'in en',
        outcome: 'translated',
      }))
    )
    expect(repo.insertSessionTranslationLanguages).toHaveBeenCalledTimes(1)
    expect(repo.insertSessionMessageTranslation).toHaveBeenCalledTimes(2)
  })

  // TODO: Review test.
  test('translates nothing in a session with no pair', async () => {
    sessionWithPair(undefined)
    expect(
      await SessionTranslationService.translateEarlierMessages(sessionId)
    ).toEqual([])
    expect(repo.getUntranslatedStudentMessages).not.toHaveBeenCalled()
  })

  // TODO: Review test.
  test("gives nothing when the messages can't be read", async () => {
    repo.getUntranslatedStudentMessages.mockRejectedValue(new Error('db down'))
    expect(
      await SessionTranslationService.translateEarlierMessages(sessionId)
    ).toEqual([])
  })
})

describe('getSavedTranslations', () => {
  beforeEach(() => {
    vi.mocked(SessionRepo.getSessionById).mockResolvedValue({
      studentId,
      volunteerId,
    } as never)
  })

  // TODO: Review test.
  test.each([
    ['student', studentId],
    ['coach', volunteerId],
  ])('loads them for the %s', async (_, id) => {
    repo.getSessionMessageTranslations.mockResolvedValue([])
    expect(
      await SessionTranslationService.getSavedTranslations(sessionId, id)
    ).toEqual([])
  })

  // TODO: Review test.
  test('refuses anyone else', async () => {
    await expect(
      SessionTranslationService.getSavedTranslations(sessionId, getUuid())
    ).rejects.toThrow(NotAllowedError)
  })
})
