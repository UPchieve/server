import { runInTransaction, TransactionClient } from '../db'
import logger from '../logger'
import * as CleverAPIService from '../services/CleverAPIService'
import * as FedCredService from '../services/FederatedCredentialService'
import { saveRosterSisId } from '../models/RosterSisId'

/**
 * One-off backfill for students the Clever district sync rostered before it
 * started saving SSO links. Without a link, their first Clever or ClassLink
 * sign-in is held as if the account might belong to someone else.
 *
 * For every connected district, this matches Clever's students by email to
 * accounts the sync created (sign-up source 'Roster') and writes what the
 * sync now writes:
 *   - Clever districts: a Clever federated credential.
 *   - ClassLink districts (Clever AnySchool): the student's roster sis_id.
 *
 * Delete this script once it has run in production.
 */

type LinkCounts = {
  matched: number
  linked: number
}

export default async function backfillRosterSsoLinks() {
  const districts = await CleverAPIService.getConnectedDistricts()
  const totals: LinkCounts = { matched: 0, linked: 0 }

  for (const { districtId, accessToken } of districts) {
    try {
      const district = await CleverAPIService.getDistrict(
        districtId,
        accessToken
      )
      const viaClassLink = CleverAPIService.isClassLinkDistrict(district)
      const counts = await backfillDistrict(accessToken, viaClassLink)
      totals.matched += counts.matched
      totals.linked += counts.linked
      logger.info('Backfilled roster SSO links for district.', {
        districtId,
        viaClassLink,
        ...counts,
      })
    } catch (err) {
      logger.error('Failed to backfill roster SSO links for district.', {
        err,
        districtId,
      })
    }
  }

  logger.info('Finished backfilling roster SSO links.', {
    districts: districts.length,
    ...totals,
  })
}

async function backfillDistrict(
  accessToken: string,
  viaClassLink: boolean
): Promise<LinkCounts> {
  const counts: LinkCounts = { matched: 0, linked: 0 }
  const schools = await CleverAPIService.getSchoolsInDistrict(accessToken)

  for (const school of schools) {
    for await (const students of CleverAPIService.getStudentPagesInSchool(
      school.id,
      accessToken
    )) {
      const page = await runInTransaction((tc) =>
        linkRosteredStudents(
          students.map((s) => ({
            cleverId: s.id,
            email: s.email,
            sisId: s.roles.student.sis_id,
          })),
          viaClassLink,
          tc
        )
      )
      counts.matched += page.matched
      counts.linked += page.linked
    }
  }
  return counts
}

/**
 * Links one page of a district's Clever students to the rostered accounts
 * with their emails. Only accounts the roster sync created are touched, and,
 * for Clever, only ones without a Clever link yet.
 */
export async function linkRosteredStudents(
  students: { cleverId: string; email?: string; sisId?: string }[],
  viaClassLink: boolean,
  tc: TransactionClient
): Promise<LinkCounts> {
  const byEmail = new Map<string, (typeof students)[number]>()
  for (const s of students) {
    if (s.email) byEmail.set(s.email.toLowerCase(), s)
  }
  if (!byEmail.size) return { matched: 0, linked: 0 }

  const { rows } = await tc.query<{ id: string; email: string }>(
    `SELECT u.id, lower(u.email) AS email
     FROM users u
     JOIN signup_sources ss ON ss.id = u.signup_source_id
     WHERE ss.name = 'Roster'
       AND lower(u.email) = ANY($1)
       AND NOT u.test_user
       AND NOT COALESCE(u.deleted, false)
       AND ($2 OR NOT EXISTS (
         SELECT 1 FROM federated_credentials fc
         WHERE fc.user_id = u.id AND fc.issuer = $3
       ))`,
    [[...byEmail.keys()], viaClassLink, FedCredService.Issuer.CLEVER]
  )

  let linked = 0
  for (const user of rows) {
    const student = byEmail.get(user.email)
    if (!student) continue

    if (viaClassLink) {
      if (!student.sisId) continue
      await saveRosterSisId(user.id, student.sisId, tc)
    } else {
      await FedCredService.linkAccount(
        student.cleverId,
        FedCredService.Issuer.CLEVER,
        user.id,
        tc
      )
    }
    linked++
  }
  return { matched: rows.length, linked }
}
