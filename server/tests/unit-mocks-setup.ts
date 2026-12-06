import { vi } from 'vitest'

// Unit tests only: the database tests run on the real pg and pino.
vi.mock(import('pg'), () => import('../__mocks__/pg'))
vi.mock(import('pino'), () => import('../__mocks__/pino'))
