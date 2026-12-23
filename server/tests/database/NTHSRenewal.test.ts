import { describe, it, expect } from 'vitest'
import { getClient } from '../../db'
import { getNthsRenewalState } from '../../models/NTHSRenewal'
import { createChapter, createChapterMember } from './seed-utils'

const client = getClient()

const SCHOOL_YEAR = '2027-07-01'

describe('getNthsRenewalState', () => {
  it('returns the chapter dates and no answers for a fresh chapter', async () => {
    const closedAt = '2027-03-01T00:00:00.000Z'
    const groupId = await createChapter(client, closedAt)
    const viewerId = await createChapterMember(client, groupId)
    const { rows } = await client.query(
      `UPDATE nths_groups SET created_at = $2 WHERE id = $1 RETURNING created_at`,
      [groupId, '2026-01-02T03:04:05.000Z']
    )

    const state = await getNthsRenewalState(
      groupId,
      viewerId,
      SCHOOL_YEAR,
      client
    )

    expect(state?.createdAt).toEqual(rows[0].created_at)
    expect(state?.closedAt?.toISOString()).toBe(closedAt)
    expect(state).toMatchObject({
      hasConfirmedPresident: false,
      viewerCandidacy: 'none',
    })
  })
})
