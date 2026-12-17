import { getClient } from '../../db'
import type { Uuid } from '../../types/shared'
import { RepoCreateError, RepoReadError } from '../Errors'
import { getDbUlid, makeSomeRequired } from '../pgUtils'
import * as pgQueries from './pg.queries'
import type { SessionTranslationOutcome } from './types'

export async function getSessionTranslationLanguages(sessionId: Uuid) {
  try {
    const [row] = await pgQueries.getSessionTranslationLanguages.run(
      { sessionId },
      getClient()
    )
    if (row) return makeSomeRequired(row, ['studentId', 'decided'])
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function insertSessionTranslationLanguages(data: {
  sessionId: Uuid
  volunteerId: Uuid
  studentLanguage?: string
  volunteerLanguage?: string
}) {
  try {
    await pgQueries.insertSessionTranslationLanguages.run(data, getClient())
  } catch (err) {
    throw new RepoCreateError(err)
  }
}

export async function getUntranslatedStudentMessages(sessionId: Uuid) {
  try {
    const rows = await pgQueries.getUntranslatedStudentMessages.run(
      { sessionId },
      getClient()
    )
    return rows.map((row) =>
      makeSomeRequired(row, ['id', 'senderId', 'contents'])
    )
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getSessionMessageTranslations(sessionId: Uuid) {
  try {
    const rows = await pgQueries.getSessionMessageTranslations.run(
      { sessionId },
      getClient()
    )
    return rows.map((row) =>
      makeSomeRequired(row, ['user', 'contents', 'outcome'])
    )
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function insertSessionMessageTranslation(data: {
  sessionId: Uuid
  sessionMessageId?: Uuid
  audioTranscriptMessageId?: Uuid
  sourceLanguage?: string
  targetLanguage: string
  translatedText?: string
  outcome: SessionTranslationOutcome
}) {
  try {
    await pgQueries.insertSessionMessageTranslation.run(
      { ...data, id: getDbUlid() },
      getClient()
    )
  } catch (err) {
    throw new RepoCreateError(err)
  }
}
