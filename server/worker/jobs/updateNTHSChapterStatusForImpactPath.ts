import { Ulid } from '../../models/pgUtils'
import { Job } from 'bull'
import * as NTHSService from '../../services/NTHSGroupsService'

export type UpdateNTHSChapterStatusJobData = {
  nthsGroupId: Ulid
}

/**
 * Calculate the NTHS chapter's status (i.e. "official" or "pending") based off of their group impact.
 */
export default async function (job: Job<UpdateNTHSChapterStatusJobData>) {
  const { nthsGroupId } = job.data
  const { becameOfficial, membersTutoring } =
    await NTHSService.updateChapterStatus(nthsGroupId)
  if (becameOfficial) {
    await NTHSService.notifyOfOfficialStatus(nthsGroupId, membersTutoring)
  }
}
