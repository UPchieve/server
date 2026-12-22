import type { Response, Router } from 'express'
import type { SessionTranslationsResponse } from '@upchieve/api-contracts/sessions'
import * as SessionTranslationService from '../../services/SessionTranslationService'
import { asUlid } from '../../utils/type-utils'
import { extractUser } from '../extract-user'
import { resError } from '../res-error'

export function routeSessionTranslations(router: Router) {
  router.get(
    '/sessions/:sessionId/translations',
    async (req, res: Response<SessionTranslationsResponse>) => {
      try {
        const translations =
          await SessionTranslationService.getSavedTranslations(
            asUlid(req.params.sessionId),
            extractUser(req).id
          )
        res.json({ translations })
      } catch (err) {
        resError(res, err)
      }
    }
  )
}
