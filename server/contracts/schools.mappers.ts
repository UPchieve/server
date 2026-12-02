import type { School } from '../models/School'
import type { SchoolPublic } from '@upchieve/api-contracts/eligibility'

export function toSchoolPublic(school: School): SchoolPublic {
  return {
    id: school.id,
    upchieveId: school.id,
    name: school.name,
    districtName: school.district,
    city: school.city,
    state: school.state,
  }
}
