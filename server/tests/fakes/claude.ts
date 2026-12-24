import { http } from 'msw'
import type { Body, FakeExternalService } from '.'
import bedrockTutorBot from './recordings/bedrock/tutorBot.json'
import foundryTutorBot from './recordings/foundry/tutorBot.json'

export const bedrock: FakeExternalService<{
  tutorBot: typeof bedrockTutorBot
}> = {
  name: 'Bedrock',
  url: 'https://bedrock-runtime.:region.amazonaws.com/model/:modelId/invoke',
  recordings: { tutorBot: bedrockTutorBot },
  matchOn: ({ system, messages, ...rest }: Body) => rest,
  refusal: { name: 'ValidationException' },
  refuse: (message: string) =>
    Response.json(
      { message },
      { status: 400, headers: { 'x-amzn-errortype': 'ValidationException' } }
    ),
}

export const foundry: FakeExternalService<{
  tutorBot: typeof foundryTutorBot
}> = {
  name: 'Foundry',
  url: 'https://:resource.services.ai.azure.com/anthropic/v1/messages',
  recordings: { tutorBot: foundryTutorBot },
  // `model` names our deployment.
  matchOn: ({ system, messages, model, ...rest }: Body) => rest,
  refusal: { status: 400, type: 'invalid_request_error' },
  refuse: (message: string) =>
    Response.json(
      { type: 'error', error: { type: 'invalid_request_error', message } },
      { status: 400 }
    ),
}

/** Foundry's login. Never record it: its request carries our client secret. */
export const azureLogin = http.post(
  'https://login.microsoftonline.com/:tenant/oauth2/v2.0/token',
  () =>
    Response.json({
      token_type: 'Bearer',
      expires_in: 3600,
      access_token: 'fake-token',
    })
)
