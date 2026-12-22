import { test, expect } from 'vitest'
import { getClient } from '../../db'
import { insertSingleRow } from '../db-utils'
import { buildUserRow } from '../mocks/generate'
import {
  getRosterSisIdForUser,
  saveRosterSisId,
} from '../../models/RosterSisId'

const client = getClient()

test("saves a sis_id per user, replaces it on a later sync, and reads back each user's own", async () => {
  const user = await insertSingleRow('users', buildUserRow(), client)
  const otherUser = await insertSingleRow('users', buildUserRow(), client)

  await saveRosterSisId(user.id, 'sourced-id-1', client)
  await saveRosterSisId(otherUser.id, 'other-sourced-id', client)
  await saveRosterSisId(user.id, 'sourced-id-2', client)

  expect(await getRosterSisIdForUser(user.id)).toBe('sourced-id-2')
  expect(await getRosterSisIdForUser(otherUser.id)).toBe('other-sourced-id')
})
