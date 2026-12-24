/**
 * Preloaded by `pnpm e2e:backend`, whose Bedrock keys are bogus. Foundry isn't
 * faked: that takes MSW's own interception, which hangs the server's other
 * HTTP/2 (mswjs/interceptors#853).
 */
import { replaying } from '.'
import { bedrock } from './claude'
import { answerHttp2 } from './http2'

answerHttp2(/^bedrock-runtime\..+\.amazonaws\.com$/, () => [replaying(bedrock)])
