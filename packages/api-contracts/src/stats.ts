import type { Day, Hour } from './shared.js'

export type HeatMapDay = { [hour in Hour]: number }

export type HeatMap = { [day in Day]: HeatMapDay }

export type WaitTimeHeatMapResponse = {
  heatMap: HeatMap
}

export type VolunteerStatsResponse = {
  ongoingSessions: number
  studentsServedThisYear: number
}
