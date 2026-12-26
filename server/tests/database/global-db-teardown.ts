import { execSync } from 'child_process'

const isCI = process.env.CI

export async function teardown(): Promise<void> {
  if (!isCI) {
    try {
      execSync('docker compose --profile db-test rm -fsv database-ci')
    } catch (error) {
      console.error('Error stopping Docker Compose:', (error as Error).message)
    }
  }
}

// Vitest skips teardown when a run is interrupted.
process.on('SIGINT', teardown)
process.on('SIGTERM', teardown)
