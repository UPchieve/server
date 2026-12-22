import { test, expect } from 'vitest'
import { getClient, runInTransaction } from '../../../db'
import { getRosterSisIdForUser } from '../../../models/RosterSisId'
import { linkRosteredStudents } from '../../../scripts/backfill-roster-sso-links'
import { Issuer } from '../../../services/FederatedCredentialService'
import { insertSingleRow } from '../../db-utils'
import { buildUserRow } from '../../mocks/generate'

const client = getClient()

async function insertUser(signupSource: 'Roster' | 'Other') {
  const user = await insertSingleRow('users', buildUserRow(), client)
  await client.query(
    `UPDATE users SET signup_source_id = (SELECT id FROM signup_sources WHERE name = $1) WHERE id = $2`,
    [signupSource, user.id]
  )
  return user
}

async function cleverIdsFor(userId: string) {
  const { rows } = await client.query(
    'SELECT id FROM federated_credentials WHERE user_id = $1 AND issuer = $2',
    [userId, Issuer.CLEVER]
  )
  return rows.map((r) => r.id)
}

test('links rostered students without a Clever link to their Clever id', async () => {
  const rostered = await insertUser('Roster')
  const selfSignedUp = await insertUser('Other')
  const alreadyLinked = await insertUser('Roster')
  await client.query(
    'INSERT INTO federated_credentials (id, issuer, user_id) VALUES ($1, $2, $3)',
    ['existing-clever-id', Issuer.CLEVER, alreadyLinked.id]
  )
  const students = [
    { cleverId: 'clever-rostered', email: rostered.email.toUpperCase() },
    { cleverId: 'clever-self', email: selfSignedUp.email },
    { cleverId: 'clever-other', email: alreadyLinked.email },
  ]

  const counts = await runInTransaction((tc) =>
    linkRosteredStudents(students, false, tc)
  )

  expect(counts).toEqual({ matched: 1, linked: 1 })
  expect(await cleverIdsFor(rostered.id)).toEqual(['clever-rostered'])
  expect(await cleverIdsFor(selfSignedUp.id)).toEqual([])
  expect(await cleverIdsFor(alreadyLinked.id)).toEqual(['existing-clever-id'])
})

test('saves the sis_id for rostered students in a ClassLink district instead of a Clever link', async () => {
  const rostered = await insertUser('Roster')

  const counts = await runInTransaction((tc) =>
    linkRosteredStudents(
      [{ cleverId: 'clever-cl', email: rostered.email, sisId: 'sourced-id-1' }],
      true,
      tc
    )
  )

  expect(counts).toEqual({ matched: 1, linked: 1 })
  expect(await getRosterSisIdForUser(rostered.id)).toBe('sourced-id-1')
  expect(await cleverIdsFor(rostered.id)).toEqual([])
})
