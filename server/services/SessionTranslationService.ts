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
const ENGLISH_AWS_TRANSCRIBE_CODE = 'en-US'

// Amazon Translate's code for "detect the source language".
const DETECT_SOURCE_LANGUAGE = 'auto'

const LATEX_PREFIX = 'LATEX:'

// Maps the language selections made on the frontend to AWS Translate and
// Transcribe codes.
const LANGUAGES = new Map(
  Object.entries({
    Arabic: { awsTranslateCode: 'ar', awsTranscribeCode: 'ar-SA' },
    Bengali: { awsTranslateCode: 'bn', awsTranscribeCode: 'bn-IN' },
    Chinese: { awsTranslateCode: 'zh', awsTranscribeCode: 'zh-CN' },
    French: { awsTranslateCode: 'fr', awsTranscribeCode: 'fr-FR' },
    German: { awsTranslateCode: 'de', awsTranscribeCode: 'de-DE' },
    'Haitian Creole': { awsTranslateCode: 'ht', awsTranscribeCode: 'ht-HT' },
    Hindi: { awsTranslateCode: 'hi', awsTranscribeCode: 'hi-IN' },
    Japanese: { awsTranslateCode: 'ja', awsTranscribeCode: 'ja-JP' },
    Korean: { awsTranslateCode: 'ko', awsTranscribeCode: 'ko-KR' },
    Punjabi: { awsTranslateCode: 'pa', awsTranscribeCode: 'pa-IN' },
    Polish: { awsTranslateCode: 'pl', awsTranscribeCode: 'pl-PL' },
    Portuguese: { awsTranslateCode: 'pt', awsTranscribeCode: 'pt-BR' },
    'Persian (Farsi)': { awsTranslateCode: 'fa', awsTranscribeCode: 'fa-IR' },
    Filipino: { awsTranslateCode: 'tl', awsTranscribeCode: 'tl-PH' },
    Russian: { awsTranslateCode: 'ru', awsTranscribeCode: 'ru-RU' },
    Swahili: { awsTranslateCode: 'sw', awsTranscribeCode: 'sw-KE' },
    Spanish: { awsTranslateCode: 'es', awsTranscribeCode: 'es-US' },
    Thai: { awsTranslateCode: 'th', awsTranscribeCode: 'th-TH' },
    Turkish: { awsTranslateCode: 'tr', awsTranscribeCode: 'tr-TR' },
    Ukrainian: { awsTranslateCode: 'uk', awsTranscribeCode: 'uk-UA' },
    Vietnamese: { awsTranslateCode: 'vi', awsTranscribeCode: 'vi-VN' },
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

/**
 * The languages to listen for in a translated session's audio, as Amazon
 * Transcribe codes.
 */
export async function getTranscribeLanguages(sessionId: Uuid) {
  try {
    const languages = await getOrDecideLanguagePair(sessionId)
    const language = [...LANGUAGES.values()].find(
      ({ awsTranslateCode }) => awsTranslateCode === languages?.student
    )
    return language && [language.awsTranscribeCode, ENGLISH_AWS_TRANSCRIBE_CODE]
  } catch (err) {
    logger.error('Failed to get the languages to transcribe', {
      err,
      sessionId,
    })
  }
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
 * Translates a chat message or audio transcript into the receiver's language
 * and saves the translation.
 */
export async function translateMessage(message: {
  sessionId: Uuid
  messageId: Uuid
  senderId: Uuid
  message: string
  type?: 'audio-transcription'
}): Promise<SessionTranslationEvent | undefined> {
  try {
    if (message.message.startsWith(LATEX_PREFIX)) return
    // Such as speech that moderation masked.
    if (!/\p{L}/u.test(message.message)) return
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
      ...(message.type === 'audio-transcription'
        ? { audioTranscriptMessageId: message.messageId }
        : { sessionMessageId: message.messageId }),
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

/** Translates what the student wrote before the coach joined. */
export async function translateEarlierMessages(
  sessionId: Uuid
): Promise<SessionTranslationEvent[]> {
  try {
    if (!(await getOrDecideLanguagePair(sessionId))) return []
    const messages =
      await SessionTranslationRepo.getUntranslatedStudentMessages(sessionId)
    const translations = await Promise.all(
      messages.map(({ id, senderId, contents }) =>
        translateMessage({
          sessionId,
          messageId: id,
          senderId,
          message: contents,
        })
      )
    )
    return translations.filter((translation) => !!translation)
  } catch (err) {
    logger.error('Failed to translate earlier messages', { err, sessionId })
    return []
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
