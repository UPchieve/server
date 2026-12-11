import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import config from '../../config'
import logger from '../../logger'
import type {
  RenewalSource,
  RenewalWorksheet,
} from '../../services/NTHSRenewalDatesService'
import {
  NTHSRenewalDatesValidationError,
  parseRenewalDates,
} from '../../services/NTHSRenewalDatesService'
import { loadGoogleSpreadsheet } from '../../utils/google-spreadsheet'
import { overrideConfig, type MockedConfigModule } from '../mocks/config'

vi.mock<MockedConfigModule>(import('../../config'), () => ({
  __esModule: true,
  default: {
    nthsRenewal: { spreadsheetId: '' },
    nthsChecklist: {
      serviceAccountEmail: '',
      privateKey: '',
      cacheTtlMs: 300000,
    },
  },
}))
vi.mock(import('../../logger'))
vi.mock(import('../../utils/google-spreadsheet'), async () => ({
  ...(await vi.importActual('../../utils/google-spreadsheet')),
  loadGoogleSpreadsheet: vi.fn(),
}))

type Cells = Record<string, unknown>

function worksheet(
  title: string,
  headerValues: string[],
  rows: Cells[]
): RenewalWorksheet {
  return {
    title,
    headerValues,
    getRows: async () =>
      rows.map((values) => ({ get: (k: string) => values[k] })),
  }
}

const STEPS = [
  ['nominations_open', 5, 1],
  ['successor_confirmation', 8, 1],
  ['member_stage', 9, 15],
  ['close_date', 9, 30],
] as const

function dateRows(overrides: Record<string, [unknown, unknown]> = {}) {
  return STEPS.map(([step, month, day]) => ({
    step,
    month: overrides[step]?.[0] ?? month,
    day: overrides[step]?.[1] ?? day,
  }))
}

function sheet(dates: Cells[] = dateRows()): RenewalSource {
  return {
    worksheets: [worksheet('Dates', ['step', 'month', 'day'], dates)],
  }
}

const DATES = {
  nominationsOpen: '05-01',
  successorConfirmation: '08-01',
  memberStage: '09-15',
  closeDate: '09-30',
}

describe('parseRenewalDates', () => {
  it('reads the four dates, accepting numbers typed as text', async () => {
    await expect(parseRenewalDates(sheet())).resolves.toEqual(DATES)
    await expect(
      parseRenewalDates(sheet(dateRows({ nominations_open: [' 5 ', '1'] })))
    ).resolves.toEqual(DATES)
  })

  it('skips rows with a blank step', async () => {
    const [first, ...rest] = dateRows()
    await expect(
      parseRenewalDates(sheet([first, { step: ' ' }, ...rest, {}]))
    ).resolves.toEqual(DATES)
  })

  it.each<[string, RenewalSource, RegExp]>([
    [
      'a missing step',
      sheet(dateRows().slice(1)),
      /Missing step "nominations_open"/,
    ],
    [
      'a duplicate step',
      sheet([...dateRows(), dateRows()[0]]),
      /Duplicate step/,
    ],
    [
      'an unknown step',
      sheet([...dateRows(), { step: 'extra', month: 10, day: 1 }]),
      /Unknown step "extra"/,
    ],
    [
      'a step named after an object key',
      sheet([...dateRows(), { step: 'constructor', month: 10, day: 1 }]),
      /Unknown step "constructor"/,
    ],
    [
      'a fractional month',
      sheet(dateRows({ nominations_open: [6.5, 1] })),
      /invalid month or day/,
    ],
    [
      'a text month',
      sheet(dateRows({ nominations_open: ['June', 1] })),
      /invalid month or day/,
    ],
    [
      'a date cell',
      sheet(dateRows({ nominations_open: ['2027-06-01', 1] })),
      /invalid month or day/,
    ],
    [
      'month 13',
      sheet(dateRows({ close_date: [13, 1] })),
      /invalid month or day/,
    ],
    ['day 0', sheet(dateRows({ nominations_open: [5, 0] })), /not a real date/],
    [
      'day 31 in a 30-day month',
      sheet(dateRows({ member_stage: [9, 31] })),
      /not a real date/,
    ],
    [
      'Feb 29',
      sheet(dateRows({ nominations_open: [2, 29] })),
      /not a real date/,
    ],
    [
      'out-of-order dates',
      sheet(dateRows({ successor_confirmation: [4, 1] })),
      /strictly increasing/,
    ],
    [
      'two steps on one day',
      sheet(dateRows({ member_stage: [9, 30] })),
      /strictly increasing/,
    ],
    [
      'a dates tab without a day column',
      {
        worksheets: [worksheet('dates', ['step', 'month'], dateRows())],
      },
      /missing required day column/,
    ],
    ['a missing dates tab', { worksheets: [] }, /Missing "dates" worksheet/],
  ])('rejects %s', async (_label, source, reason) => {
    const parsing = parseRenewalDates(source)
    // toThrow with a message passes when undefined is thrown (vitest-dev/vitest#7260).
    await expect(parsing).rejects.toBeInstanceOf(
      NTHSRenewalDatesValidationError
    )
    await expect(parsing).rejects.toThrow(reason)
  })
})

describe('getNthsChapterRenewalDates', () => {
  const mockedLoad = vi.mocked(loadGoogleSpreadsheet)
  let restoreConfig: Array<() => void> = []

  // The module keeps a cache, so each test loads a fresh copy.
  async function freshReader() {
    vi.resetModules()
    const reader: () => Promise<unknown> = (
      await import('../../services/NTHSRenewalDatesService')
    ).getNthsChapterRenewalDates
    const freshLogger: typeof logger = (await import('../../logger')).default
    return { reader, freshLogger }
  }

  function serveSheet(source: RenewalSource) {
    mockedLoad.mockResolvedValue({
      sheetsByIndex: source.worksheets.map((w) => ({
        ...w,
        loadHeaderRow: async () => undefined,
      })),
    } as never)
  }

  beforeEach(() => {
    vi.clearAllMocks()
    restoreConfig = [
      overrideConfig(config.nthsRenewal, { spreadsheetId: 'renewal-sheet' }),
      overrideConfig(config.nthsChecklist, {
        serviceAccountEmail: 'bot@example.com',
        privateKey: 'key',
      }),
    ]
  })

  afterEach(() => {
    restoreConfig.forEach((restore) => restore())
  })

  it('returns the dates from a valid sheet', async () => {
    serveSheet(sheet())
    await expect((await freshReader()).reader()).resolves.toEqual(DATES)
    expect(mockedLoad).toHaveBeenCalledWith(
      'renewal-sheet',
      'bot@example.com',
      'key'
    )
  })

  it('is off and logs an error for an invalid sheet with no earlier good copy', async () => {
    serveSheet(sheet(dateRows({ successor_confirmation: [4, 1] })))
    const { reader, freshLogger } = await freshReader()
    await expect(reader()).resolves.toBeNull()
    expect(freshLogger.error).toHaveBeenCalledTimes(1)
  })

  it('is off when the sheet read stalls', async () => {
    vi.useFakeTimers()
    try {
      mockedLoad.mockReturnValue(new Promise(() => undefined))
      const { reader, freshLogger } = await freshReader()
      const result = reader()
      await vi.advanceTimersByTimeAsync(5000)
      await expect(result).resolves.toBeNull()
      expect(freshLogger.error).toHaveBeenCalledTimes(1)
    } finally {
      vi.useRealTimers()
    }
  })

  it('reads a broken sheet once per cache interval, not on every call', async () => {
    serveSheet(sheet(dateRows({ successor_confirmation: [4, 1] })))
    const { reader, freshLogger } = await freshReader()
    await reader()
    await reader()
    expect(mockedLoad).toHaveBeenCalledTimes(1)
    expect(freshLogger.error).toHaveBeenCalledTimes(1)
  })

  it.each([
    [
      'spreadsheet id',
      () => overrideConfig(config.nthsRenewal, { spreadsheetId: '' }),
    ],
    [
      'service account email',
      () => overrideConfig(config.nthsChecklist, { serviceAccountEmail: '' }),
    ],
    [
      'private key',
      () => overrideConfig(config.nthsChecklist, { privateKey: '' }),
    ],
  ])(
    'is off without a Google call or an error when the %s is unset',
    async (_label, unset) => {
      unset()
      const { reader, freshLogger } = await freshReader()
      await expect(reader()).resolves.toBeNull()
      expect(mockedLoad).not.toHaveBeenCalled()
      expect(freshLogger.error).not.toHaveBeenCalled()
    }
  )
})
