import { describe, test, expect, beforeEach, vi } from 'vitest'
import * as db from '../../db'
import * as FederatedCredentialRepo from '../../models/FederatedCredential'
import * as FederatedCredentialService from '../../services/FederatedCredentialService'
import * as PendingRosterService from '../../services/PendingRosterService'

vi.mock(import('../../db'))
const mockedDb = vi.mocked(db)
vi.mock(import('../../models/FederatedCredential'))
const mockedFederatedCredentialRepo = vi.mocked(FederatedCredentialRepo)
vi.mock(import('../../services/PendingRosterService'))
const mockedPendingRosterService = vi.mocked(PendingRosterService)

const tc = {} as db.TransactionClient

beforeEach(() => {
  vi.resetAllMocks()
  mockedDb.runInTransaction.mockImplementation(async (cb) => cb(tc))
})

describe('linkAccount', () => {
  test('claims pending Clever classes in the same transaction as the link', async () => {
    await FederatedCredentialService.linkAccount(
      'clever-id',
      FederatedCredentialService.Issuer.CLEVER,
      'user-id'
    )

    expect(
      mockedFederatedCredentialRepo.insertFederatedCredential
    ).toHaveBeenCalledWith(
      'clever-id',
      FederatedCredentialService.Issuer.CLEVER,
      'user-id',
      tc
    )
    expect(
      mockedPendingRosterService.claimPendingCleverRoster
    ).toHaveBeenCalledWith('clever-id', 'user-id', tc)
  })
})
