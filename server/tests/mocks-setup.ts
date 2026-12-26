// vi.mock factories are hoisted above every top-level statement, so values they read have to be computed inside them.
import { syncBuiltinESMExports } from 'node:module'
import { afterEach, vi } from 'vitest'
import { network } from './fakes'
import { answerHttp2 } from './fakes/http2'
import type { MockedConfigModule } from './mocks/config'

type MockedIoredisModule = { default: typeof import('ioredis-mock').default }

vi.mock<MockedIoredisModule>(import('ioredis'), async () => {
  const { default: RedisMock } = await import('ioredis-mock')
  Object.assign(RedisMock.prototype, { config: vi.fn() })
  return { default: RedisMock }
})
vi.mock(import('yjs'))
vi.mock(import('posthog-node'))
vi.mock(import('openai'))
vi.mock(import('@azure/core-auth'))
vi.mock(import('../services/AnalyticsService'))
vi.mock(import('../services/FeatureFlagService'))
vi.mock(import('../services/QueueService'))

vi.mock(import('../services/EventsService'))

vi.mock<MockedConfigModule>(import('../config'), () => {
  const list = (value: string | undefined, fallback: string) =>
    (value || fallback).split(',')
  const customVolunteerPartnerOrgs = list(
    process.env.SUBWAY_CUSTOM_VOLUNTEER_PARTNER_ORGS,
    'example'
  )
  const priorityMatchingPartnerOrgs = list(
    process.env.SUBWAY_PRIORITY_MATCHING_PARTNER_ORGS,
    'example'
  )
  const priorityMatchingSponsorOrgs = list(
    process.env.SUBWAY_PRIORITY_MATCHING_SPONSOR_ORGS,
    'sponsor,sponsor2'
  )
  const config = {
    NODE_ENV: 'dev',
    postgresHost: process.env.CI ? 'postgres' : 'localhost',
    // Given no port, pg uses 5432, which is a dev database.
    postgresPort: Number(process.env.DB_PORT) || 5502,
    postgresUser: 'subway',
    postgresPassword: 'Password123',
    postgresDatabase: 'upchieve',
    sessionSecret: 'secret',
    workerQueueName: 'main',
    awsS3: {
      accessKeyId: 'ACCESSKEY123',
      secretAccessKey: 'SECRETACCESSKEY789',
      region: 'us-east-2',
      photoIdBucket: 'photo-id-bucket',
      sessionPhotoBucket: 'session-photo-bucket',
    },
    volunteerPartnerManifestPath: 'localManifests/volunteer.yaml',
    studentPartnerManifestPath: 'localManifests/student.yaml',
    sponsorOrgManifestPath: 'localManifests/sponsor-orgs.yaml',
    associatedPartnerManifestPath: 'localManifests/associated-partners.yaml',
    azureClientId: 'bogus',
    azureTenantId: 'bogus',
    azureStorageSecret: 'bogus',
    mail: {
      senders: {
        noreply:
          process.env.SUBWAY_NOREPLY_EMAIL_SENDER || 'example@example.org',
        support:
          process.env.SUBWAY_SUPPORT_EMAIL_SENDER || 'example@example.org',
        nths: 'nths@example.org',
      },
      receivers: {
        contact:
          process.env.SUBWAY_CONTACT_EMAIL_RECEIVER || 'example@example.org',
        support: 'support@example.org',
      },
    },
    sendgrid: {
      apiKey: process.env.SUBWAY_SENDGRID_API_KEY || 'SG.',
      failedFirstAttemptedQuizTemplate: 'd-447e43ee9746482ca308e05069ba2e00',
      studentAbsentWarningTemplate: 'd-f27a47f3875a4dfd9f07446219ecacfc',
      studentAbsentVolunteerApologyTemplate:
        'd-2e648990eaca4b5e986a5486d8fea338',
      studentUnmatchedApologyTemplate: 'd-73756dd129344032bc4ca5d1055e1b7b',
      studentOnlyLookingForAnswersTemplate:
        'd-d78c20e2cfbe41968e458a93a6d5c7ac',
      volunteerAbsentWarningTemplate: 'd-7458c9322ae747c78b90bd93e27b9269',
      volunteerAbsentStudentApologyTemplate:
        'd-e45797aba9d04bb29a9745988a52fc1f',
      volunteerTenSessionMilestoneTemplate:
        'd-0447cf80536a430881262f8f92044b73',
      nthsRenewal: {
        handoff: 'd-379d5307180041039403b112cd7dd38f',
        confirmReturn: 'd-df9e5e4357bb41a690562802b407f7e8',
        memberStage: 'd-7a24b45b3605430e8e59035b52f1a2de',
        chapterClosed: 'd-9bdffac5ac524baa9d6316ef258ec2f8',
      },
      nthsCandidateApplicationApproved: 'nths-application-approved',
      unsubscribeGroup: { nthsAdmin: 35636 as const },
      nthsCandidateEngagment: {
        setupDay3: 'setup-day-3',
        recruitingDay3: 'recruiting-day-3',
        recruitingDay8: 'recruiting-day-8',
        recruitingDay14: 'recruiting-day-14',
        recruitingDay18: 'recruiting-day-18',
        activationA1: 'activation-a1',
        activationA2: 'activation-a2',
        activationA3: 'activation-a3',
        day21Extension: 'day-21-extension',
      },
    },
    volunteerPartnerManifests: {
      example: {
        name: 'Example - Regular',
      },
      example2: {
        name: 'Example - Email Requirement',
        requiredEmailDomains: ['example.com'],
      },
    },

    customVolunteerPartnerOrgs: customVolunteerPartnerOrgs,
    priorityMatchingPartnerOrgs,
    priorityMatchingSponsorOrgs,

    cacheKeys: {
      updateTotalVolunteerHoursLastRun: 'UPDATE_TOTAL_VOLUNTEER_HOURS_LAST_RUN',
    },

    logLevel: 'info',

    studentPartnerManifests: {
      example: {
        name: 'Example - No School',
        signupCode: 'EX1',
        highSchoolSignup: false,
        schoolSignupRequired: false,
      },
      example2: {
        name: 'Example - High School Optional',
        signupCode: 'EX2',
        highSchoolSignup: true,
        schoolSignupRequired: false,
      },
    },
    sponsorOrgManifests: {
      sponsor: {
        name: 'Sponsor',
        schools: [
          '618abe7ba0e5212595a7bf98',
          '618abe7ba0e5212595a7bf99',
          '618abe7ba0e5212595a7bf9a',
        ],
        partnerOrgs: null,
      },
      sponsor2: {
        name: 'Sponsor 2',
        schools: ['618abe7ba0e5212595a7bf9b', '618abe7ba0e5212595a7bf9c'],
        partnerOrgs: ['example', 'example2'],
      },
    },
    notificationSchedule: [
      1 * 60 * 1000,
      12 * 1000,
      12 * 1000,
      12 * 1000,
      12 * 1000,
      12 * 1000,
      12 * 1000,
      12 * 1000,
      12 * 1000,
      12 * 1000,
      12 * 1000,
      12 * 1000,
      12 * 1000,
      12 * 1000,
      12 * 1000,
    ],
    client: { host: 'localhost' },
    accountSid: 'AC12345',
    authToken: '1234567890',
    favoriteVolunteerLimit: 20,

    // recaptcha
    googleRecaptchaThreshold: 0.5,
    nthsChecklist: {
      spreadsheetId: 'test-spreadsheet-id',
      serviceAccountEmail: 'test-service-account@example.com',
      privateKey: 'test-private-key',
      cacheTtlMs: 5 * 60 * 1000,
    },

    totalQuizQuestions: 10,
    minSessionLength: 60000,

    corporatePartnerReports: {
      customAnalyticsReportPartnerOrgs: ['big-telecom'],
      batchSize: 2,
    },

    apiPort: 3000,

    // Langfuse
    langfuseSecretKey: 'test-bogus',
    langfusePublicKey: 'test-bogus',
    langfuseBaseUrl: 'test-bogus',

    // AWS Bedrock
    awsBedrockAccessKey: 'test-bedrock-access-key',
    awsBedrockSecretAccessKey: 'test-bedrock-secret-access-key',
    awsBedrockRegion: 'us-east-1',
    awsBedrockHaikuId: 'test-bedrock-haiku',
    awsBedrockSonnet4Id: 'test-bedrock-sonnet',

    // Claude on Microsoft Foundry (Bedrock fallback)
    anthropicFoundryResource: 'test-foundry-resource',
    anthropicFoundryModelId: 'test-foundry-standard',

    // TOTP
    totpEncryptionKey: 'test-encryption-key',
    totpIssuer: 'upchieve-test',
  }
  return { default: config }
})

vi.mock<{ default: Partial<typeof import('newrelic')> }>(
  import('newrelic'),
  () => {
    const newrelic = {
      noticeError: vi.fn().mockImplementation(() => {
        return
      }),
      startSegment: vi
        .fn()
        .mockImplementation(
          async (
            _name: string,
            _record: boolean,
            handler: () => Promise<unknown>
          ) => await handler()
        ),
      addCustomAttribute: vi.fn().mockImplementation(() => {
        return
      }),
    }
    return { default: newrelic }
  }
)

// Not in beforeAll: a client created on import, like OpenAIService's, keeps whatever `fetch` it finds.
network.listen()
answerHttp2(/./, network.listHandlers)
// So `import { get } from 'node:https'` gets MSW's version too.
syncBuiltinESMExports()
afterEach(() => network.resetHandlers())
