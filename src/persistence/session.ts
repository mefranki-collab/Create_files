import { db, type SessionSnapshot } from '../prompts/db'
import type { GameSession } from '../game/state'

const ACTIVE_SESSION_ID = 'active'

export async function saveSession(session: GameSession): Promise<void> {
  const snapshot: SessionSnapshot = {
    id: ACTIVE_SESSION_ID,
    updatedAt: Date.now(),
    payload: JSON.stringify({ ...session, updatedAt: Date.now() }),
  }
  await db.sessions.put(snapshot)
}

export async function loadSession(): Promise<GameSession | null> {
  const row = await db.sessions.get(ACTIVE_SESSION_ID)
  if (!row) return null
  try {
    return JSON.parse(row.payload) as GameSession
  } catch {
    return null
  }
}

export async function clearSession(): Promise<void> {
  await db.sessions.delete(ACTIVE_SESSION_ID)
}

export async function hasResumableSession(): Promise<boolean> {
  const session = await loadSession()
  if (!session) return false
  const resumable: GameSession['status'][] = [
    'SETUP',
    'PLAYER_ENTRY',
    'CATEGORY_SELECTION',
    'ROULETTE',
    'SPINNING',
    'PROMPT_REVEAL',
    'PRIVATE_REVEAL',
    'CHALLENGE_ACTIVE',
    'VOTING',
    'ROUND_RESULT',
    'PAUSED',
  ]
  return resumable.includes(session.status) && session.players.length >= 3
}
