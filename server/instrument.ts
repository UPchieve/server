import * as https from 'node:https'
import * as Sentry from '@sentry/node'
import { nodeProfilingIntegration } from '@sentry/profiling-node'
import config from './config'
import { secondsInMs } from './utils/time-utils'

// Sentry's own agent drops idle connections after 2 seconds, with no option to change it.
const agent = new https.Agent({
  keepAlive: true,
  maxSockets: 30,
  timeout: secondsInMs(60),
})

Sentry.init({
  dsn: config.sentryDsn,
  environment: config.NODE_ENV,
  release: `uc-server@${config.version}`,
  integrations: [nodeProfilingIntegration()],
  tracesSampleRate: 0.05,
  profileSessionSampleRate: 0.05,
  profileLifecycle: 'trace',
  transportOptions: {
    httpModule: {
      request: (options, callback) =>
        https.request(Object.assign({}, options, { agent }), callback),
    },
  },
})
