import { execSync } from 'child_process'

const isCI = process.env.CI

export default async function globalSetup(): Promise<void> {
  if (!isCI) {
    try {
      execSync('docker compose --profile db-test rm -fsv database-ci')
      execSync('docker compose --profile db-test up -d --wait')
      // Docker gives the database a free port, so worktrees don't clash. This prints it, like 0.0.0.0:55012.
      const address = execSync('docker compose port database-ci 5432')
      process.env.DB_PORT = new URL(`tcp://${address}`).port
    } catch (error) {
      console.error('Error in global setup:', (error as Error).message)
      process.exit(1)
    }
  }
}
