// vitest reads node-module mocks only from <root>/__mocks__, so these are wired by hand.
import { vi } from 'vitest'

vi.mock<typeof import('./mocks/pg')>(import('pg'), () => import('./mocks/pg'))
vi.mock<typeof import('./mocks/pino')>(
  import('pino'),
  () => import('./mocks/pino')
)
