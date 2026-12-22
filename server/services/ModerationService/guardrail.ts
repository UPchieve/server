import {
  ApplyGuardrailCommand,
  type GuardrailAssessment,
  type GuardrailContentFilterType,
  type GuardrailPiiEntityType,
} from '@aws-sdk/client-bedrock-runtime'
import config from '../../config'
import logger from '../../logger'
import type { PrimaryUserRole } from '../../types/users'
import { getClient } from '../AwsBedrockService'
import { shouldUseGuardrail } from '../SessionTranslationService'
import type { ModerationInfractionReasons } from './types'

const CONTENT_FILTER_REASONS: Partial<
  Record<GuardrailContentFilterType, string>
> = {
  INSULTS: 'rude',
  SEXUAL: 'other',
  HATE: 'hateful_language',
  VIOLENCE: 'safety',
  MISCONDUCT: 'safety',
}

const PII_REASONS: Partial<Record<GuardrailPiiEntityType, string>> = {
  EMAIL: 'email',
  PHONE: 'phone',
}

export function getGuardrailFailures(
  assessments: GuardrailAssessment[] = []
): ModerationInfractionReasons['failures'] {
  const failures: Record<string, string[]> = {}
  const add = (reason: string, match?: string) => {
    failures[reason] ??= []
    if (match) failures[reason].push(match)
  }
  const isBlocked = (filter: { action?: string }) => filter.action === 'BLOCKED'

  for (const {
    contentPolicy,
    wordPolicy,
    sensitiveInformationPolicy,
  } of assessments) {
    for (const { type } of contentPolicy?.filters?.filter(isBlocked) ?? [])
      add((type && CONTENT_FILTER_REASONS[type]) ?? 'other')

    const { managedWordLists, customWords } = wordPolicy ?? {}
    for (const { match } of managedWordLists?.filter(isBlocked) ?? [])
      add('profanity', match)
    for (const { match } of customWords?.filter(isBlocked) ?? [])
      add('other', match)

    const { piiEntities, regexes } = sensitiveInformationPolicy ?? {}
    for (const { type, match } of piiEntities?.filter(isBlocked) ?? [])
      add((type && PII_REASONS[type]) ?? 'pii', match)
    for (const { name, match } of regexes?.filter(isBlocked) ?? [])
      add(name ?? 'other', match)
  }
  return Object.keys(failures).length ? failures : { other: [] }
}

/**
 * Moderates a message from a student with a Bedrock guardrail, for a message
 * that is to be translated.
 */
export async function moderateWithGuardrail({
  message,
  senderId,
  sessionId,
  userType,
}: {
  message: string
  senderId: string
  sessionId: string
  userType: PrimaryUserRole
}): Promise<ModerationInfractionReasons | undefined> {
  if (!config.awsBedrockGuardrailId || userType !== 'student') return
  try {
    if (!(await shouldUseGuardrail(sessionId, senderId))) return
    const response = await getClient().send(
      new ApplyGuardrailCommand({
        guardrailIdentifier: config.awsBedrockGuardrailId,
        guardrailVersion: config.awsBedrockGuardrailVersion,
        source: 'INPUT',
        content: [{ text: { text: message } }],
      }),
      { abortSignal: AbortSignal.timeout(config.moderateMessageTimeLimitMs) }
    )
    if (response.action === 'GUARDRAIL_INTERVENED')
      return { failures: getGuardrailFailures(response.assessments) }
  } catch (err) {
    logger.error('Moderation guardrail failed', { err, sessionId })
  }
}
