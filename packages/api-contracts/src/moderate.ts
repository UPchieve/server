import type { ErrorResponse } from './shared.js'

export type ModerationCategory =
  | 'ADDRESS'
  | 'Alcohol'
  | 'Drugs & Tobacco'
  | 'EMAIL'
  | 'Explicit'
  | 'Gambling'
  | 'GRAPHIC'
  | 'HARASSMENT_OR_ABUSE'
  | 'HATE_SPEECH'
  | 'Hate Symbols'
  | 'INSULT'
  | 'LINK'
  | 'Low Confidence / Ambiguous Content'
  | 'Non-Explicit Nudity of Intimate parts and Kissing'
  | 'Person detected in image'
  | 'PHONE'
  | 'PROFANITY'
  | 'Rude Gestures'
  | 'SEXUAL'
  | 'Swimwear or Underwear'
  | 'Violence'
  | 'VIOLENCE_OR_THREAT'
  | 'Visually Disturbing'

export type ModerationInfractionReasons = {
  failures: Record<string, string[]>
}

export type ModerationResultPublic = boolean | ModerationInfractionReasons

export type ModerateMessageResponse = {
  isClean: ModerationResultPublic
}

export type ModerateImageResultPublic = {
  isClean: boolean
  failures: ModerationCategory[]
}

export type ModerateImageResultResponse =
  | ModerateImageResultPublic
  | ErrorResponse
  | void
