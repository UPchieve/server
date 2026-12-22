import {
  TranslateClient,
  TranslateTextCommand,
} from '@aws-sdk/client-translate'
import config from '../config'
import logger from '../logger'
import { NotAllowedError } from '../models/Errors'
import * as SessionRepo from '../models/Session/queries'
import * as SessionTranslationRepo from '../models/SessionTranslation'
import type { SessionTranslationOutcome } from '../models/SessionTranslation'
import type { Uuid } from '../types/shared'
import { isSessionParticipant } from '../utils/session-utils'
import { secondsInMs } from '../utils/time-utils'
import { getLanguageTranslationFlag } from './FeatureFlagService'

const translateClient = new TranslateClient({
  region: config.awsTranslateRegion,
  credentials: {
    accessKeyId: config.awsTranslateAccessKey,
    secretAccessKey: config.awsTranslateSecretAccessKey,
  },
  requestHandler: {
    requestTimeout: secondsInMs(5),
    throwOnRequestTimeout: true,
  },
  maxAttempts: 1,
})

const ENGLISH_AWS_TRANSLATE_CODE = 'en'

// Amazon Translate's code for "detect the source language".
const DETECT_SOURCE_LANGUAGE = 'auto'

const LATEX_PREFIX = 'LATEX:'

// Maps the language selections made on the frontend to AWS Translate codes.
const LANGUAGES = new Map(
  Object.entries({
    Arabic: { awsTranslateCode: 'ar' },
    Bengali: { awsTranslateCode: 'bn' },
    Chinese: { awsTranslateCode: 'zh' },
    French: { awsTranslateCode: 'fr' },
    German: { awsTranslateCode: 'de' },
    'Haitian Creole': { awsTranslateCode: 'ht' },
    Hindi: { awsTranslateCode: 'hi' },
    Japanese: { awsTranslateCode: 'ja' },
    Korean: { awsTranslateCode: 'ko' },
    Punjabi: { awsTranslateCode: 'pa' },
    Polish: { awsTranslateCode: 'pl' },
    Portuguese: { awsTranslateCode: 'pt' },
    'Persian (Farsi)': { awsTranslateCode: 'fa' },
    Filipino: { awsTranslateCode: 'tl' },
    Russian: { awsTranslateCode: 'ru' },
    Swahili: { awsTranslateCode: 'sw' },
    Spanish: { awsTranslateCode: 'es' },
    Thai: { awsTranslateCode: 'th' },
    Turkish: { awsTranslateCode: 'tr' },
    Ukrainian: { awsTranslateCode: 'uk' },
    Vietnamese: { awsTranslateCode: 'vi' },
  })
)

function getLanguage(name?: string) {
  return name ? LANGUAGES.get(name) : undefined
}

type SessionLanguages = { student: string; volunteer: string }

export function pickSessionLanguages(
  studentLanguage: string | undefined,
  volunteerLanguages: string[]
): SessionLanguages | undefined {
  const language = getLanguage(studentLanguage)
  if (!language) return
  if (volunteerLanguages.some((name) => getLanguage(name) === language)) return
  return {
    student: language.awsTranslateCode,
    volunteer: ENGLISH_AWS_TRANSLATE_CODE,
  }
}

/** Whether to moderate this user's messages with the guardrail */
export async function shouldUseGuardrail(sessionId: Uuid, userId: Uuid) {
  const row =
    await SessionTranslationRepo.getSessionTranslationLanguages(sessionId)
  if (row?.studentId !== userId || !getLanguage(row.studentPreferredLanguage))
    return false
  return getLanguageTranslationFlag(userId)
}

// A rematched session gets its own pair.
async function getOrDecideLanguagePair(sessionId: Uuid) {
  const row =
    await SessionTranslationRepo.getSessionTranslationLanguages(sessionId)
  if (!row?.volunteerId) return

  let languages: SessionLanguages | undefined
  if (row.decided) {
    if (row.studentLanguage && row.volunteerLanguage)
      languages = {
        student: row.studentLanguage,
        volunteer: row.volunteerLanguage,
      }
  } else {
    if (!(await getLanguageTranslationFlag(row.studentId))) return
    languages = pickSessionLanguages(
      row.studentPreferredLanguage,
      row.volunteerSpokenLanguages ?? []
    )
    await SessionTranslationRepo.insertSessionTranslationLanguages({
      sessionId,
      volunteerId: row.volunteerId,
      studentLanguage: languages?.student,
      volunteerLanguage: languages?.volunteer,
    })
  }
  return languages && { studentId: row.studentId, ...languages }
}

async function translate(
  text: string,
  sourceAwsCode: string,
  targetAwsCode: string
) {
  try {
    const result = await translateClient.send(
      new TranslateTextCommand({
        Text: text,
        SourceLanguageCode: sourceAwsCode,
        TargetLanguageCode: targetAwsCode,
      })
    )
    return {
      translatedText: result.TranslatedText,
      sourceLanguage: result.SourceLanguageCode,
    }
  } catch (err) {
    logger.error('Amazon Translate failed', { err })
    return {}
  }
}

export type SessionTranslationEvent = {
  sessionId: Uuid
  user: Uuid
  contents: string
  translation?: string
  outcome: SessionTranslationOutcome
}

/**
 * Translates a chat message into the receiver's language and saves the
 * translation.
 */
export async function translateMessage(message: {
  sessionId: Uuid
  messageId: Uuid
  senderId: Uuid
  message: string
  type?: 'audio-transcription'
}): Promise<SessionTranslationEvent | undefined> {
  try {
    if (message.type || message.message.startsWith(LATEX_PREFIX)) return
    const languages = await getOrDecideLanguagePair(message.sessionId)
    if (!languages) return

    const [source, target] =
      message.senderId === languages.studentId
        ? [DETECT_SOURCE_LANGUAGE, languages.volunteer]
        : [languages.volunteer, languages.student]
    const { translatedText, sourceLanguage } = await translate(
      message.message,
      source,
      target
    )
    const outcome = translatedText ? 'translated' : 'failed'
    await SessionTranslationRepo.insertSessionMessageTranslation({
      sessionId: message.sessionId,
      sessionMessageId: message.messageId,
      sourceLanguage,
      targetLanguage: target,
      translatedText,
      outcome,
    })
    return {
      sessionId: message.sessionId,
      user: message.senderId,
      contents: message.message,
      translation: translatedText,
      outcome,
    }
  } catch (err) {
    logger.error('Failed to translate a session message', {
      err,
      sessionId: message.sessionId,
    })
  }
}

export async function getSavedTranslations(sessionId: Uuid, userId: Uuid) {
  const session = await SessionRepo.getSessionById(sessionId)
  if (!isSessionParticipant(session.studentId, session.volunteerId, userId))
    throw new NotAllowedError(
      'Only session participants can see its translations'
    )
  return SessionTranslationRepo.getSessionMessageTranslations(sessionId)
}
