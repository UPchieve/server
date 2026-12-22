import { runInTransaction, TransactionClient } from '../db'
import * as Repo from '../models/FederatedCredential'
import * as PendingRosterService from './PendingRosterService'

export enum Issuer {
  CLASSLINK = 'https://launchpad.classlink.com',
  CLEVER = 'https://clever.com',
  GOOGLE = 'https://accounts.google.com',
}

export async function getFedCredForUser(profileId: string, issuer: string) {
  return Repo.getFederatedCredential(profileId, issuer)
}

export async function linkAccount(
  profileId: string,
  issuer: string,
  userId: string,
  tc?: TransactionClient
) {
  return runInTransaction(async (tc: TransactionClient) => {
    await Repo.insertFederatedCredential(profileId, issuer, userId, tc)
    if (issuer === Issuer.CLEVER) {
      await PendingRosterService.claimPendingCleverRoster(profileId, userId, tc)
    }
  }, tc)
}
