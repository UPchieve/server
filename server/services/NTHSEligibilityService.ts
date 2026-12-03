import { CaughtError } from '../models/Errors'

export class NthsStudentConversionConfigurationError extends CaughtError {
  readonly httpStatus = 500
  readonly defaultClientMessage =
    'NTHS registration is unavailable because the at-large chapter is not configured.'

  constructor() {
    super({ message: 'The NTHS at-large chapter is not configured' })
  }
}

export class NthsStudentConversionEligibilityError extends CaughtError {
  readonly httpStatus = 403
  readonly defaultClientMessage = 'You are not eligible for NTHS.'

  constructor(context: Record<string, unknown>) {
    super({
      message: 'User is not eligible for NTHS',
      context,
    })
  }
}

export class NthsStudentInviteConversionRequiredError extends CaughtError {
  readonly httpStatus = 403
  readonly defaultClientMessage =
    'Add volunteer access before joining a chapter.'

  constructor() {
    super({
      message: 'Student must add volunteer access before joining',
      code: 'NTHS_STUDENT_CONVERSION_REQUIRED',
    })
  }
}

export class NthsStudentMissingGradeError extends CaughtError {
  readonly httpStatus = 422
  readonly defaultClientMessage = 'Add your grade before joining NTHS.'

  constructor() {
    super({
      message: 'Student has no grade on file',
      code: 'NTHS_GRADE_REQUIRED',
    })
  }
}

export class NthsStudentMissingSecondaryEmailError extends CaughtError {
  readonly httpStatus = 422
  readonly defaultClientMessage = 'Add a secondary email before joining NTHS.'

  constructor() {
    super({
      message: 'Student has no secondary email',
      code: 'NTHS_SECONDARY_EMAIL_REQUIRED',
    })
  }
}

export class NthsHighSchoolEligibilityError extends CaughtError {
  readonly httpStatus = 403
  readonly defaultClientMessage =
    'NTHS is only available to high school students.'

  constructor(context: Record<string, unknown>) {
    super({
      message: 'User is not in a high school grade',
      context,
    })
  }
}
