// TODO: Review this test module.

import { describe, expect, test, vi } from 'vitest'
import { ChimeSDKMeetingsClient } from '@aws-sdk/client-chime-sdk-meetings'
import * as AwsChimeService from '../../services/AwsChimeService'

vi.mock(import('../../logger'))

describe('startTranscription', () => {
  // TODO: Review test.
  test.each([
    [
      'the languages it is given',
      ['es-US', 'en-US'],
      { IdentifyLanguage: true, LanguageOptions: 'es-US,en-US' },
    ],
    ['English by default', undefined, { LanguageCode: 'en-US' }],
  ])('listens for %s', async (_, languages, settings) => {
    const send = vi
      .spyOn(ChimeSDKMeetingsClient.prototype, 'send')
      .mockImplementation(async () => ({ $metadata: { httpStatusCode: 200 } }))

    expect(await AwsChimeService.startTranscription('meeting', languages)).toBe(
      true
    )
    expect(send.mock.lastCall?.[0].input).toEqual({
      MeetingId: 'meeting',
      TranscriptionConfiguration: { EngineTranscribeSettings: settings },
    })
  })
})
