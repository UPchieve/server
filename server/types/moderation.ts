export const CENSORED_BY = {
  regex: 'regex',
  ai: 'ai',
  guardrail: 'guardrail',
} as const

export type ModerationSystem = keyof typeof CENSORED_BY
