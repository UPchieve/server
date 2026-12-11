import { describe, test, expect, beforeEach, vi } from 'vitest'
import { isBlockedEmailDomain } from '../../utils/emailDomain-utils'
import * as EmailDomainBlocklistRepo from '../../models/EmailDomainBlocklist/queries'

vi.mock(import('../../models/EmailDomainBlocklist/queries'))
const mockedRepo = vi.mocked(EmailDomainBlocklistRepo)

describe('isBlockedEmailDomain', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  test('returns true when email domain is in blocklist', async () => {
    mockedRepo.getEmailDomainBlocklistEntry.mockResolvedValueOnce({
      id: 1,
      domain: 'blocked.com',
    })

    const result = await isBlockedEmailDomain('user@blocked.com')

    expect(result).toBe(true)
    expect(mockedRepo.getEmailDomainBlocklistEntry).toHaveBeenCalledWith(
      'blocked.com'
    )
  })

  test('returns false when email domain is not in blocklist', async () => {
    mockedRepo.getEmailDomainBlocklistEntry.mockResolvedValueOnce(undefined)

    const result = await isBlockedEmailDomain('user@allowed.com')

    expect(result).toBe(false)
    expect(mockedRepo.getEmailDomainBlocklistEntry).toHaveBeenCalledWith(
      'allowed.com'
    )
  })

  test('extracts domain correctly from email address', async () => {
    mockedRepo.getEmailDomainBlocklistEntry.mockResolvedValueOnce(undefined)

    await isBlockedEmailDomain('test.user+tag@subdomain.example.com')

    expect(mockedRepo.getEmailDomainBlocklistEntry).toHaveBeenCalledWith(
      'subdomain.example.com'
    )
  })

  test('normalizes the domain before checking the blocklist', async () => {
    mockedRepo.getEmailDomainBlocklistEntry.mockResolvedValueOnce({
      id: 1,
      domain: 'blocked.com',
    })

    expect(await isBlockedEmailDomain('User@BLOCKED.COM')).toBe(true)
    expect(mockedRepo.getEmailDomainBlocklistEntry).toHaveBeenCalledWith(
      'blocked.com'
    )
  })
})
