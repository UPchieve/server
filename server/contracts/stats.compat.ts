// Compile-time proofs that the package's restated types match subway's.
import type { HeatMap, HeatMapDay } from '@upchieve/api-contracts/stats'
import type {
  HeatMap as SubwayHeatMap,
  HeatMapDay as SubwayHeatMapDay,
} from '../utils/session-utils'
import type { Assert, Equal } from '../utils/type-utils'

export type HeatMapDayMatches = Assert<Equal<HeatMapDay, SubwayHeatMapDay>>
export type HeatMapMatches = Assert<Equal<HeatMap, SubwayHeatMap>>
