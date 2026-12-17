import {
  describe,
  test,
  it,
  expect,
  beforeEach,
  afterEach,
  vi,
  type Mock,
} from 'vitest'
import bcrypt from 'bcrypt'
import {
  checkNames,
  checkEmail,
  checkPassword,
  hashPassword,
  verifyPassword,
  RegistrationError,
  authPassport,
} from '../../utils/auth-utils'
import { InputError, NotAllowedError } from '../../models/Errors'
import * as RecaptchaService from '../../services/RecaptchaService'
import * as EmailDomainBlocklist from '../../models/EmailDomainBlocklist'
import { RoleContext } from '../../services/UserRolesService'

vi.mock(import('../../services/RecaptchaService'))
vi.mock(import('../../models/EmailDomainBlocklist'))
const mockedEmailDomainBlocklist = vi.mocked(EmailDomainBlocklist)

describe('name validator', () => {
  test('accepts two valid names', async () => {
    expect(checkNames('Somebodys', 'Name')).toBeUndefined()
  })
  test('accepts names with spaces', async () => {
    expect(checkNames('Name With', 'Spaces')).toBeUndefined()
  })
  test('accepts names with hyphens', async () => {
    expect(checkNames('Name', 'Hyphenated-Surname')).toBeUndefined()
  })
  test('rejects a valid first name and URL last name', async () => {
    expect(() => {
      checkNames('Somebodys', 'https://bit.ly')
    }).toThrow()
  })
  test('rejects a URL first name and valid last name', async () => {
    expect(() => {
      checkNames('https://bit.ly', 'Name')
    }).toThrow()
  })
  test('rejects a URL mixed in with other text in at least one name', async () => {
    expect(() => {
      checkNames('Congratulations! Visit https://bit.ly!', 'Name')
    }).toThrow()
  })
})

describe('email validator', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })
  test('accepts a valid email', async () => {
    mockedEmailDomainBlocklist.getEmailDomainBlocklistEntry.mockResolvedValue(
      undefined
    )
    await expect(checkEmail('user@gmail.com')).resolves.not.toThrow()
  })

  test('rejects an invalid email format (InputError)', async () => {
    await expect(checkEmail('not-an-email')).rejects.toThrow(InputError)
  })

  test('rejects a disposable email (NotAllowedError)', async () => {
    mockedEmailDomainBlocklist.getEmailDomainBlocklistEntry.mockResolvedValue({
      id: 123,
      domain: 'mailshan.com',
    })
    const check = checkEmail('user@mailshan.com')
    await expect(check).rejects.toThrow(NotAllowedError)
    await expect(check).rejects.toHaveProperty('context', {
      blockedEmailDomain: 'mailshan.com',
    })
    await expect(check).rejects.toHaveProperty('code', 'BLOCKED_EMAIL_DOMAIN')
  })
})

describe('password validator', () => {
  test.each([
    ['ASCII characters', 'Ab1' + 'x'.repeat(69)], // 3+69 = 72
    ['accented characters', 'Ab11' + 'é'.repeat(34)], // 4+(2*34) = 72
    ['emoji characters', 'Ab11' + '😀'.repeat(17)], // 4+(4*17) = 72
  ])('accepts a 72-byte password containing %s', (_label, password) => {
    expect(checkPassword(password)).toBe(true)
  })

  test.each([
    ['73 ASCII characters', 'Ab1' + 'x'.repeat(70)], // 3+70 = 73
    ['73 bytes with accented characters', 'Ab1' + 'é'.repeat(35)], // 3+(2*35) = 73
    ['75 bytes with emoji characters', 'Ab1' + '😀'.repeat(18)], // 3+(4*18) = 75
    ['a large request', 'Ab1' + 'x'.repeat(100_000)],
  ])('rejects a password containing %s', (_label, password) => {
    expect(() => checkPassword(password)).toThrow(InputError)
    expect(() => checkPassword(password)).toThrow(
      expect.objectContaining({
        constructor: InputError,
        message: 'Password must be at most 72 bytes long',
      })
    )
  })

  test.each(['', '7', 'abcDE67', 'é'.repeat(7)])(
    'rejects a password shorter than 8 characters (%#)',
    (password) => {
      expect(() => checkPassword(password)).toThrow(
        expect.objectContaining({
          constructor: InputError,
          message: 'Password must be min 8 characters long',
        })
      )
    }
  )

  test('accepts a password that is exactly 8 characters long', () => {
    expect(checkPassword('abcDE678')).toBe(true)
  })

  test('password must contain a number', async () => {
    expect(() => {
      checkPassword('a-B-c-D-')
    }).toThrow(
      expect.objectContaining({
        constructor: RegistrationError,
        message: 'Password must contain at least one number',
      })
    )
  })

  test('password must contain a lowercase letter', async () => {
    expect(() => {
      checkPassword('ABC--456')
    }).toThrow(
      expect.objectContaining({
        constructor: RegistrationError,
        message: 'Password must contain at least one lowercase letter',
      })
    )
  })

  test('password must contain an uppercase letter', async () => {
    expect(() => {
      checkPassword('abc--456')
    }).toThrow(
      expect.objectContaining({
        constructor: RegistrationError,
        message: 'Password must contain at least one uppercase letter',
      })
    )
  })

  test('valid password', async () => {
    expect(checkPassword('abcdABCD1234!@#$')).toBe(true)
  })
})

describe('password hashing', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  test.each(['', '7', 'abcDE67', 'é'.repeat(7)])(
    'rejects short password before invoking bcrypt (%#)',
    async (password) => {
      const genSalt = vi.spyOn(bcrypt, 'genSalt')
      const hash = vi.spyOn(bcrypt, 'hash')

      await expect(hashPassword(password)).rejects.toBeInstanceOf(InputError)
      await expect(hashPassword(password)).rejects.toMatchObject({
        message: 'Password must be min 8 characters long',
        clientMessage:
          'Whoops! That password is too short. Please use at minimum 8 letters, numbers, or symbols.',
      })
      expect(genSalt).not.toHaveBeenCalled()
      expect(hash).not.toHaveBeenCalled()
    }
  )

  test.each([
    'Ab1' + 'x'.repeat(70), // 3+70 = 73
    'Ab1' + 'é'.repeat(35), // 3+(35*2) = 73
    'Ab111' + '😀'.repeat(17), // 5+(17*4) = 73
    'Ab1' + 'x'.repeat(100_000),
  ])('rejects too-long input before invoking bcrypt (%#)', async (password) => {
    const genSalt = vi.spyOn(bcrypt, 'genSalt')
    const hash = vi.spyOn(bcrypt, 'hash')

    await expect(hashPassword(password)).rejects.toThrow(
      expect.objectContaining({
        constructor: InputError,
        message: 'Password must be at most 72 bytes long',
      })
    )
    expect(genSalt).not.toHaveBeenCalled()
    expect(hash).not.toHaveBeenCalled()
  })

  test('hashes and verifies a password that is 72-bytes', async () => {
    const password = 'x'.repeat(72)
    const hash = await hashPassword(password)

    await expect(verifyPassword(password, hash)).resolves.toBe(true)
    await expect(verifyPassword('WrongPassword', hash)).resolves.toBe(false)
  })

  test.each(['00000001', 'é'.repeat(8)])(
    'hashes and verifies an 8-character password (%#)',
    async (password) => {
      const hash = await hashPassword(password)

      await expect(verifyPassword(password, hash)).resolves.toBe(true)
    }
  )

  test('still verifies existing passwords longer than the new limit', async () => {
    const password = 'x'.repeat(100)
    const existingHash = await bcrypt.hash(password, 4)

    await expect(verifyPassword(password, existingHash)).resolves.toBe(true)
  })
})

describe('authPassport', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  describe('checkRecaptcha', () => {
    it('Should call next() if the request passes recaptcha validations', async () => {
      ;(RecaptchaService.validateRequestRecaptcha as Mock).mockResolvedValue(
        true
      )
      const req = {
        headers: {
          'g-recaptcha-response': 'testToken',
        },
      } as any
      const res = {} as any
      const nextMock = vi.fn()

      await authPassport.checkRecaptcha(req, res, nextMock)
      expect(nextMock).toHaveBeenCalled()
    })

    it('Should not call next() if the request fails recaptcha validations', async () => {
      ;(RecaptchaService.validateRequestRecaptcha as Mock).mockResolvedValue(
        false
      )
      const req = {
        headers: {
          'g-recaptcha-response': 'testToken',
        },
      } as any
      const mockRes = {
        status: vi.fn().mockReturnThis(),
        json: vi.fn(),
      }
      const nextMock = vi.fn()
      await authPassport.checkRecaptcha(req, mockRes as any, nextMock)
      expect(nextMock).not.toHaveBeenCalled()
      expect(mockRes.status).toHaveBeenCalledWith(500)
    })
  })
})

describe('isVolunteer', () => {
  const buildMockRes = () => ({
    status: vi.fn().mockReturnThis(),
    json: vi.fn(),
  })

  it('Rejects with 403 if user is not actively in volunteer mode', () => {
    // Has the volunteer role, but is currently acting as a student
    const req = {
      user: {
        id: 'user-id',
        roleContext: new RoleContext(
          ['student', 'volunteer'],
          'student',
          'volunteer'
        ),
      },
    } as any
    const mockRes = buildMockRes()
    const nextMock = vi.fn()

    authPassport.isVolunteer(req, mockRes as any, nextMock)

    expect(nextMock).not.toHaveBeenCalled()
    expect(mockRes.status).toHaveBeenCalledWith(403)
    expect(mockRes.json).toHaveBeenCalledWith({ err: 'Unauthorized' })
  })

  it('Calls next() if the user is in volunteer mode', () => {
    const req = {
      user: {
        id: 'user-id',
        roleContext: new RoleContext(['volunteer'], 'volunteer', 'volunteer'),
      },
    } as any
    const mockRes = buildMockRes()
    const nextMock = vi.fn()

    authPassport.isVolunteer(req, mockRes as any, nextMock)

    expect(nextMock).toHaveBeenCalled()
    expect(mockRes.status).not.toHaveBeenCalled()
  })
})
