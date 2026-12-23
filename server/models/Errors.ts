import { CustomError } from 'ts-custom-error'
import type { ErrorCode } from '@upchieve/api-contracts/vocabulary/errors'

export abstract class CaughtError extends CustomError {
  abstract readonly httpStatus: number
  abstract readonly defaultClientMessage: string
  readonly clientMessage?: string
  readonly clientTitle?: string
  readonly code?: ErrorCode
  readonly context: Record<string, unknown>
  readonly cause?: unknown
  constructor({
    message,
    clientMessage,
    clientTitle,
    code,
    context = {},
    cause,
  }: {
    message: string
    clientMessage?: string
    clientTitle?: string
    code?: ErrorCode
    context?: Record<string, unknown>
    cause?: unknown
  }) {
    super(message)
    this.clientMessage = clientMessage
    this.clientTitle = clientTitle
    this.code = code
    this.context = context
    this.cause = cause
  }
}

export class UserNotFoundError extends CustomError {
  constructor(attemptedParam: string, attemptedValue: string) {
    super(
      `user not found via parameter ${attemptedParam} and value ${attemptedValue}`
    )
  }
}

export class RepoCreateError extends CustomError {
  constructor(arg: unknown) {
    if (arg instanceof RepoCreateError) return arg
    else {
      const msg =
        typeof arg === 'string'
          ? arg
          : `Database create error: ${(arg as Error).message}`
      super(msg)
    }
  }
}
export class RepoReadError extends CustomError {
  constructor(arg: unknown) {
    if (arg instanceof RepoReadError) return arg
    else {
      const msg =
        typeof arg === 'string'
          ? arg
          : `Database read error: ${(arg as Error).message}`
      super(msg)
    }
  }
}

export class RepoUpsertError extends CustomError {
  constructor(arg: unknown) {
    if (arg instanceof RepoUpsertError) return arg
    else {
      const msg =
        typeof arg === 'string'
          ? arg
          : `Database upsert error: ${(arg as Error).message}`
      super(msg)
    }
  }
}

export class RepoUpdateError extends CustomError {
  constructor(arg: unknown) {
    if (arg instanceof RepoUpdateError) return arg
    else {
      const msg =
        typeof arg === 'string'
          ? arg
          : `Database update error: ${(arg as Error).message}`
      super(msg)
    }
  }
}
export class RepoDeleteError extends CustomError {
  constructor(arg: unknown) {
    if (arg instanceof RepoDeleteError) return arg
    else {
      const msg =
        typeof arg === 'string'
          ? arg
          : `Database delete error: ${(arg as Error).message}`
      super(msg)
    }
  }
}

export class RepoTransactionError extends CustomError {
  constructor(arg: unknown) {
    if (arg instanceof RepoTransactionError) return arg
    else {
      const msg =
        typeof arg === 'string'
          ? arg
          : `Database transaction error: ${(arg as Error).message}`
      super(msg)
    }
  }
}

type ClientErrorOptions = {
  code?: ErrorCode
  context?: Record<string, unknown>
  cause?: unknown
}

export class NotAllowedError extends CaughtError {
  readonly httpStatus = 403
  readonly defaultClientMessage = "You don't have access to that."

  constructor(
    message: string,
    {
      clientMessage = message,
      code,
      context,
      cause,
    }: ClientErrorOptions & { clientMessage?: string } = {}
  ) {
    super({ message, clientMessage, code, context, cause })
  }
}
export class InputError extends CaughtError {
  readonly httpStatus = 422
  readonly defaultClientMessage = "Something in that request isn't right."

  constructor(
    message: string,
    {
      clientMessage = message,
      code,
      context,
      cause,
    }: ClientErrorOptions & { clientMessage?: string } = {}
  ) {
    super({ message, clientMessage, code, context, cause })
  }
}
export class LookupError extends CaughtError {
  readonly httpStatus = 422
  readonly defaultClientMessage = "We couldn't find what you were looking for."

  constructor(
    message: string,
    { code, context, cause }: ClientErrorOptions = {}
  ) {
    super({ message, clientMessage: message, code, context, cause })
  }
}
export class NotAuthenticatedError extends CaughtError {
  readonly httpStatus = 401
  readonly defaultClientMessage = 'Request is not authenticated'

  constructor() {
    super({ message: 'Request is not authenticated' })
  }
}
export class AlreadyInUseError extends CaughtError {
  readonly httpStatus = 409
  readonly defaultClientMessage = "That's already in use."

  constructor(message: string) {
    super({ message, clientMessage: message })
  }
}
export class TwilioError extends CustomError {
  message: string
  status: number
  constructor(message: string, status: number) {
    super()
    this.message = message
    this.status = status
  }
}

export class QueueJoinError extends CaughtError {
  readonly httpStatus = 409
  readonly defaultClientMessage =
    "We couldn't add you to the queue. Please refresh the page and try again."
}

export class SessionJoinError extends CaughtError {
  readonly httpStatus = 422
  readonly defaultClientMessage =
    'Something went wrong. Please try joining again or reaching out to support.'
}

export class HttpError extends CustomError {
  httpStatus: number
  constructor(message: string, httpStatus: number) {
    super(message)
    this.httpStatus = httpStatus
  }
}

export class AlreadyInNTHSGroupError extends CaughtError {
  readonly httpStatus = 422
  readonly defaultClientMessage = 'User already in a group'

  constructor() {
    super({ message: 'User already in a group' })
  }
}
export class NTHSGroupNameTakenError extends CaughtError {
  readonly httpStatus = 422
  readonly defaultClientMessage = 'That team name is already taken.'

  constructor(message: string) {
    super({ message, clientMessage: message })
  }
}

export class CannotRemoveSoleNTHSAdminError extends CaughtError {
  readonly httpStatus = 422
  readonly defaultClientMessage =
    'Cannot remove the only existing admin of a group'

  constructor() {
    super({ message: 'Cannot remove the only existing admin of a group' })
  }
}

export class NTHSSchoolAlreadyClaimedError extends CaughtError {
  readonly httpStatus = 422
  readonly defaultClientMessage =
    'Another NTHS chapter is already associated with this school. Contact nths@upchieve.org for assistance.'

  constructor() {
    super({
      message:
        'Another NTHS chapter is already associated with this school. Contact nths@upchieve.org for assistance.',
    })
  }
}

export class NTHSChapterSchoolFixedError extends CaughtError {
  readonly httpStatus = 422
  readonly defaultClientMessage =
    'This chapter is already associated with a school. Contact nths@upchieve.org to change it.'

  constructor() {
    super({
      message:
        'This chapter is already associated with a school. Contact nths@upchieve.org to change it.',
    })
  }
}

export class NTHSChapterAffiliatedError extends CaughtError {
  readonly httpStatus = 422
  readonly defaultClientMessage =
    'Your chapter is already school-approved. Contact nths@upchieve.org to change it.'

  constructor() {
    super({ message: 'The NTHS chapter is already school-affiliated' })
  }
}

export class NTHSChapterClosedError extends CaughtError {
  readonly httpStatus = 403
  readonly defaultClientMessage =
    "This chapter has closed and isn't accepting new members."

  constructor() {
    super({ message: 'The NTHS chapter has closed' })
  }
}

export class NTHSFormerMemberJoinError extends CaughtError {
  readonly httpStatus = 403
  readonly defaultClientMessage =
    "You can't rejoin a chapter you left or were removed from."

  constructor() {
    super({
      message: 'The user is a former member of this NTHS chapter',
      code: 'NTHS_FORMER_MEMBER',
    })
  }
}

export class NTHSApplicationExistsError extends CaughtError {
  readonly httpStatus = 409
  readonly defaultClientMessage = 'You already have an NTHS application.'

  constructor(message: string) {
    super({ message, clientMessage: message })
  }
}

export class NotAHighSchoolerNTHSJoinError extends CaughtError {
  readonly httpStatus = 422
  readonly defaultClientMessage =
    'You must be a current high school student to join NTHS'

  constructor() {
    super({
      message: 'You must be a current high school student to join NTHS',
    })
  }
}

export class SessionMeetingExistsError extends CustomError {}

export class UnsupportedFileTypeError extends CustomError {
  constructor(message: string) {
    super(message)
  }
}

export class PhotoDnaServiceError extends CaughtError {
  readonly httpStatus = 503
  readonly defaultClientMessage =
    "Your image can't be uploaded at this time. Please reach out to support at support@upchieve.org for assistance."
}

export class PhotoDnaMatchError extends CustomError {
  constructor() {
    super(
      "Your image can't be uploaded at this time. Please reach out to support at support@upchieve.org for assistance."
    )
  }
}

export class UnauthorizedFeature extends CaughtError {
  readonly httpStatus = 403
  readonly defaultClientMessage = 'You are not authorized to use this feature'
}

export class NTHSApprovalExpiredError extends CaughtError {
  readonly httpStatus = 422
  readonly defaultClientMessage =
    "Your approval to start an NTHS chapter has run out. Email nths@upchieve.org and we'll help you apply again."
}

export class DirectMessageModerationError extends CaughtError {
  readonly httpStatus: number
  readonly defaultClientMessage: string

  constructor(
    public readonly reasons: string[],
    public readonly unavailable = false
  ) {
    const message = unavailable
      ? 'Unable to check this message. Please try again.'
      : 'This message could not be sent because it did not pass moderation.'
    super({
      message,
      code: unavailable ? 'MODERATION_UNAVAILABLE' : 'MODERATION_BLOCKED',
    })
    this.httpStatus = unavailable ? 503 : 422
    this.defaultClientMessage = message
  }
}
