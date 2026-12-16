import { Job } from 'bull'
import logger from '../../logger'
import { closeAbandonedQueueWaits } from '../../services/SessionOfferService'

export default async (job: Job<undefined>): Promise<void> => {
  const { closed, failedCoachIds } = await closeAbandonedQueueWaits()
  logger.info(`${job.name} closed ${closed} abandoned queue waits`)
  if (failedCoachIds.length)
    throw new Error(
      `${job.name} failed for coaches: ${failedCoachIds.join(', ')}`
    )
}
