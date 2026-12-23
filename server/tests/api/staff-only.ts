import { Client, signedInAs, signedInAsStaff, signedOut } from './app'
import { createCoach, createStaff } from './people'

type Send = (client: Client) => PromiseLike<{ status: number }>

export async function statusForNonStaff(send: Send) {
  const coach = await createCoach()
  return {
    signedOut: (await send(signedOut)).status,
    coach: (await send(signedInAs(coach))).status,
    coachPastSecondStep: (await send(signedInAsStaff(coach))).status,
    staffWithoutSecondStep: (await send(signedInAs(await createStaff())))
      .status,
  }
}

export const ONLY_STAFF = {
  signedOut: 401,
  coach: 403,
  coachPastSecondStep: 403,
  staffWithoutSecondStep: 403,
}
