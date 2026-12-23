import { vi } from 'vitest'
import config from '../../../config'
import { loadGoogleSpreadsheet } from '../../../utils/google-spreadsheet'
import { overrideConfig } from '../../mocks/config'
import { setUpApi } from '../app'

type Row = Record<string, string>

const RENEWAL_SHEET_ID = 'test-renewal-spreadsheet-id'

const RENEWAL_DATES = {
  nominationsOpen: { month: '5', day: '1' },
  successorConfirmation: { month: '8', day: '1' },
  memberStage: { month: '9', day: '15' },
  closeDate: { month: '9', day: '30' },
}

const CHECKLIST_TABS: Record<string, Row[]> = {
  README: [],
  'Get started': [
    task('complete-president-orientation', { skippable: 'FALSE' }),
    task('name-your-chapter'),
    task('read-the-guide', { checkable: 'FALSE' }),
    task('plan-first-meeting'),
    task('retired-task', { active: 'FALSE' }),
  ],
  'Recruit your team': [
    task('three-members-tutoring'),
    task('text-five-friends-or-peers'),
  ],
}

const HOME_TABS: Record<string, Row[]> = {
  dates: [
    { step: 'nominations_open', ...RENEWAL_DATES.nominationsOpen },
    { step: 'successor_confirmation', ...RENEWAL_DATES.successorConfirmation },
    { step: 'member_stage', ...RENEWAL_DATES.memberStage },
    { step: 'close_date', ...RENEWAL_DATES.closeDate },
  ],
  tips: [
    { tip: 'Meet every week', live: 'TRUE' },
    { tip: 'Not ready yet', live: 'FALSE' },
  ],
  links: [
    link('For everyone', { members: 'TRUE', admin_link: '/for-admins' }),
    link('Admins only', { members: 'FALSE' }),
    link('Not live', { members: 'TRUE', live: 'FALSE' }),
    link('Unsafe', { members: 'TRUE', link: 'javascript:alert(1)' }),
  ],
  resource_groups: [
    { group: 'Tutoring', subtitle: 'Before a session', icon: 'book' },
    { group: 'Running a chapter', subtitle: 'For admins', icon: 'flag' },
  ],
  resources: [
    { ...link('Tutor well', { members: 'TRUE' }), group: 'Tutoring', icon: '' },
    { ...link('Plan', { members: 'FALSE' }), group: 'Tutoring', icon: '' },
    {
      ...link('Run a meeting', { members: 'FALSE' }),
      group: 'Running a chapter',
      icon: '',
    },
  ],
}

function task(key: string, overrides: Row = {}): Row {
  return {
    item_key: key,
    title: key,
    checkable: 'TRUE',
    skippable: 'TRUE',
    active: 'TRUE',
    ...overrides,
  }
}

function link(title: string, overrides: Row = {}): Row {
  return {
    title,
    body: `About ${title}`,
    link: 'https://example.org/page',
    live: 'TRUE',
    ...overrides,
  }
}

function toWorksheets(tabs: Record<string, Row[]>) {
  return Object.entries(tabs).map(([title, rows], index) => ({
    sheetId: index,
    title,
    index,
    headerValues: [...new Set(rows.flatMap((row) => Object.keys(row)))],
    loadHeaderRow: async () => {},
    getRows: async () =>
      rows.map((row) => ({ get: (key: string) => row[key] })),
  }))
}

/** Serve the team's Google Sheets from the tabs above. Services cache them, so the content is fixed. */
function serveSheets() {
  overrideConfig(config, {
    nthsRenewal: { spreadsheetId: RENEWAL_SHEET_ID },
  } as Partial<typeof config>)
  vi.mocked(loadGoogleSpreadsheet).mockImplementation(async (spreadsheetId) => {
    const tabs = spreadsheetId === RENEWAL_SHEET_ID ? HOME_TABS : CHECKLIST_TABS
    return {
      spreadsheetId,
      sheetsByIndex: toWorksheets(tabs),
    } as unknown as Awaited<ReturnType<typeof loadGoogleSpreadsheet>>
  })
}

export function setUpNthsApi() {
  setUpApi()
  serveSheets()
}
