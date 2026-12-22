import { getClient, TransactionClient } from '../../db'
import { RepoReadError, RepoUpsertError } from '../Errors'
import { makeSomeRequired, Ulid } from '../pgUtils'
import * as pgQueries from './pg.queries'

export async function saveRosterSisId(
  userId: Ulid,
  sisId: string,
  tc: TransactionClient
) {
  try {
    await pgQueries.saveRosterSisId.run({ userId, sisId }, tc)
  } catch (err) {
    throw new RepoUpsertError(err)
  }
}

export async function getRosterSisIdForUser(
  userId: Ulid
): Promise<string | undefined> {
  try {
    const result = await pgQueries.getRosterSisIdForUser.run(
      { userId },
      getClient()
    )
    if (result.length) return makeSomeRequired(result[0], ['sisId']).sisId
  } catch (err) {
    throw new RepoReadError(err)
  }
}
