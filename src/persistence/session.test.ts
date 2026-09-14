import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../prompts/db'
import { createSession } from '../game/state'
import {
  clearSession,
  hasResumableSession,
  loadSession,
  saveSession,
} from '../persistence/session'

describe('session persistence', () => {
  beforeEach(async () => {
    await db.delete()
    await db.open()
  })

  it('saves and restores a session snapshot', async () => {
    const session = createSession({
      status: 'ROULETTE',
      players: [
        { id: '1', name: 'Ada' },
        { id: '2', name: 'Bea' },
        { id: '3', name: 'Cara' },
      ],
      currentRound: 2,
    })
    await saveSession(session)
    const loaded = await loadSession()
    expect(loaded?.status).toBe('ROULETTE')
    expect(loaded?.players).toHaveLength(3)
    expect(loaded?.currentRound).toBe(2)
    expect(await hasResumableSession()).toBe(true)
  })

  it('clears sessions and rejects non-resumable home state', async () => {
    await saveSession(createSession({ status: 'HOME', players: [] }))
    expect(await hasResumableSession()).toBe(false)
    await clearSession()
    expect(await loadSession()).toBeNull()
  })
})
