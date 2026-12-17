import { test, expect } from 'vitest'
import { getClient } from '../../db'
import { addMessageToSessionById } from '../../models/Session'
import { insertSessionAudioTranscriptMessage } from '../../models/SessionAudioTranscriptMessages/queries'
import {
  getSessionMessageTranslations,
  getSessionTranslationLanguages,
  getUntranslatedStudentMessages,
  insertSessionMessageTranslation,
  insertSessionTranslationLanguages,
} from '../../models/SessionTranslation'
import { insertSingleRow } from '../db-utils'
import { buildSessionRow } from '../mocks/generate'

const studentId = '01919662-885c-d39a-1749-5aaf18cf5d3b'
const volunteerId = '01919662-8804-8772-ecf7-b08dfa28c6e4'

async function insertSession() {
  const client = getClient()
  const row = await buildSessionRow({ studentId, volunteerId }, client)
  const { id } = await insertSingleRow('sessions', row, client)
  return id
}

test("reads a session's languages, then the pair of languages decided", async () => {
  const client = getClient()
  const sessionId = await insertSession()
  await client.query(
    'UPDATE upchieve.users SET preferred_language = $1 WHERE id = $2',
    ['Spanish', studentId]
  )
  await client.query(
    'UPDATE upchieve.volunteer_profiles SET languages = $1 WHERE user_id = $2',
    [['French', 'Thai'], volunteerId]
  )

  const undecided = {
    studentId,
    volunteerId,
    studentPreferredLanguage: 'Spanish',
    volunteerSpokenLanguages: ['French', 'Thai'],
    decided: false,
  }
  expect(await getSessionTranslationLanguages(sessionId)).toEqual(undecided)

  const pair = { studentLanguage: 'es', volunteerLanguage: 'en' }
  await insertSessionTranslationLanguages({ sessionId, volunteerId, ...pair })
  // Inserting again for the same coach keeps the first pair.
  await insertSessionTranslationLanguages({ sessionId, volunteerId })

  expect(await getSessionTranslationLanguages(sessionId)).toEqual({
    ...undecided,
    decided: true,
    ...pair,
  })
})

// TODO: Review test.
test("finds the student's untranslated messages", async () => {
  const sessionId = await insertSession()
  const translated = await addMessageToSessionById(sessionId, studentId, 'hola')
  const untranslated = await addMessageToSessionById(
    sessionId,
    studentId,
    'ayuda'
  )
  await addMessageToSessionById(sessionId, volunteerId, 'hi')
  const translation = {
    sessionId,
    sessionMessageId: translated,
    targetLanguage: 'en',
    translatedText: 'hello',
    outcome: 'translated' as const,
  }
  await insertSessionMessageTranslation(translation)
  // Sent as the coach joined, a message can get translated twice.
  await insertSessionMessageTranslation(translation)

  expect(await getUntranslatedStudentMessages(sessionId)).toEqual([
    { id: untranslated, senderId: studentId, contents: 'ayuda' },
  ])
})

test('loads each translation, translated or failed, with its message', async () => {
  const sessionId = await insertSession()
  const translated = await addMessageToSessionById(sessionId, studentId, 'hola')
  const failed = await addMessageToSessionById(sessionId, studentId, 'adiós')
  const spoken = await insertSessionAudioTranscriptMessage({
    sessionId,
    userId: volunteerId,
    message: 'good morning',
    saidAt: new Date(),
  })
  await insertSessionMessageTranslation({
    sessionId,
    sessionMessageId: translated,
    targetLanguage: 'en',
    translatedText: 'hello',
    outcome: 'translated',
  })
  await insertSessionMessageTranslation({
    sessionId,
    sessionMessageId: failed,
    targetLanguage: 'en',
    outcome: 'failed',
  })
  await insertSessionMessageTranslation({
    sessionId,
    audioTranscriptMessageId: spoken,
    targetLanguage: 'es',
    translatedText: 'buenos días',
    outcome: 'translated',
  })

  expect(await getSessionMessageTranslations(sessionId)).toEqual(
    expect.arrayContaining([
      {
        user: studentId,
        contents: 'hola',
        translation: 'hello',
        outcome: 'translated',
      },
      {
        user: studentId,
        contents: 'adiós',
        outcome: 'failed',
      },
      {
        user: volunteerId,
        contents: 'good morning',
        translation: 'buenos días',
        outcome: 'translated',
      },
    ])
  )
})
