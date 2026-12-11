import type { PoolConfig } from 'pg'

const client = {
  async query(_text: string): Promise<any> {},
  release(): void {},
}

export class Pool {
  readonly options: any
  constructor(options?: PoolConfig) {
    this.options = options
  }
  on(_event: string, _listener: () => void): void {}
  async connect(): Promise<typeof client> {
    return client
  }
  async end(): Promise<void> {}
}
