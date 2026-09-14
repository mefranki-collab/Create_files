import type { CategoryId, GameMode, Intensity, PromptDefinition } from '../prompts/schema'
import { ALL_CATEGORIES } from '../prompts/schema'

export type GameStatus =
  | 'HOME'
  | 'SETUP'
  | 'PLAYER_ENTRY'
  | 'CATEGORY_SELECTION'
  | 'ROULETTE'
  | 'SPINNING'
  | 'PROMPT_REVEAL'
  | 'PRIVATE_REVEAL'
  | 'CHALLENGE_ACTIVE'
  | 'VOTING'
  | 'ROUND_RESULT'
  | 'GAME_SUMMARY'
  | 'PAUSED'
  | 'SETTINGS'
  | 'HOW_TO_PLAY'
  | 'PROMPT_PACKAGES'

export interface Player {
  id: string
  name: string
}

export type RoundCount = 5 | 10 | 15 | 20 | 'unlimited'

export interface GameSettings {
  mode: GameMode
  rounds: RoundCount
  intensity: Intensity | 'any'
  timerEnabled: boolean
  votingEnabled: boolean
  skipLimit: number
  soundEnabled: boolean
  vibrationEnabled: boolean
}

export interface RoundRecord {
  roundNumber: number
  playerId: string
  promptId: string
  category: CategoryId
  success: boolean
  skipped: boolean
  points: number
}

export interface GameSession {
  id: string
  status: GameStatus
  previousStatus?: GameStatus
  settings: GameSettings
  players: Player[]
  enabledCategories: CategoryId[]
  currentRound: number
  activePlayerId: string | null
  currentPrompt: PromptDefinition | null
  currentCategory: CategoryId | null
  usedPromptIds: string[]
  recentCategories: CategoryId[]
  recentPlayerIds: string[]
  scores: Record<string, number>
  skipsUsed: Record<string, number>
  rounds: RoundRecord[]
  timerRemaining: number | null
  timerRunning: boolean
  lastResult: {
    success: boolean
    skipped: boolean
    points: number
    message: string
  } | null
  voteWinnerId: string | null
  createdAt: number
  updatedAt: number
}

export const DEFAULT_SETTINGS: GameSettings = {
  mode: 'casual',
  rounds: 10,
  intensity: 'any',
  timerEnabled: true,
  votingEnabled: true,
  skipLimit: 2,
  soundEnabled: true,
  vibrationEnabled: true,
}

export function createSession(partial?: Partial<GameSession>): GameSession {
  const now = Date.now()
  return {
    id: crypto.randomUUID(),
    status: 'HOME',
    settings: { ...DEFAULT_SETTINGS },
    players: [],
    enabledCategories: [...ALL_CATEGORIES],
    currentRound: 0,
    activePlayerId: null,
    currentPrompt: null,
    currentCategory: null,
    usedPromptIds: [],
    recentCategories: [],
    recentPlayerIds: [],
    scores: {},
    skipsUsed: {},
    rounds: [],
    timerRemaining: null,
    timerRunning: false,
    lastResult: null,
    voteWinnerId: null,
    createdAt: now,
    updatedAt: now,
    ...partial,
  }
}

export function isGameComplete(session: GameSession): boolean {
  if (session.settings.rounds === 'unlimited') return false
  return session.currentRound >= session.settings.rounds
}

export function canSkip(session: GameSession, playerId: string): boolean {
  const used = session.skipsUsed[playerId] ?? 0
  return used < session.settings.skipLimit
}
