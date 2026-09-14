import { create } from 'zustand'
import type { CategoryId, PromptDefinition } from '../prompts/schema'
import { ALL_CATEGORIES } from '../prompts/schema'
import {
  type GameSession,
  type GameSettings,
  type GameStatus,
  type Player,
  createSession,
  canSkip,
  isGameComplete,
  DEFAULT_SETTINGS,
} from './state'
import { pickNextPlayerId, selectPrompt } from './selector'
import { applyScore, scoreEventForPrompt } from './scoring'
import { getEnabledPrompts } from '../prompts/registry'
import { saveSession, loadSession, clearSession, hasResumableSession } from '../persistence/session'
import { playTone, vibrate } from '../lib/feedback'

type SessionFields = GameSession

interface GameActions {
  ready: boolean
  canContinue: boolean
  init: () => Promise<void>
  goHome: () => void
  openSettings: () => void
  openHowToPlay: () => void
  openPackages: () => void
  startSetup: () => void
  quickPlay: () => void
  continueGame: () => Promise<void>
  setSettings: (patch: Partial<GameSettings>) => void
  setPlayers: (players: Player[]) => void
  addPlayer: (name: string) => boolean
  removePlayer: (id: string) => void
  shufflePlayers: () => void
  setCategories: (categories: CategoryId[]) => void
  beginGame: () => Promise<void>
  prepareRoulette: () => Promise<void>
  spin: () => Promise<void>
  finishSpin: (prompt: PromptDefinition, category: CategoryId) => void
  revealPrivateDone: () => void
  startChallenge: () => void
  pauseTimer: () => void
  resumeTimer: () => void
  tickTimer: () => void
  resolveChallenge: (success: boolean) => void
  submitHostVote: (winnerId: string) => void
  skipPrompt: () => void
  confirmSkip: () => Promise<void>
  nextRound: () => Promise<void>
  endGame: () => void
  playAgain: () => Promise<void>
  newPlayers: () => void
  persist: () => Promise<void>
  setFeedback: (sound: boolean, vibration: boolean) => void
}

type GameStore = SessionFields & GameActions

function normalizeName(name: string): string {
  return name.trim().replace(/\s+/g, ' ')
}

function sessionSlice(state: GameStore): GameSession {
  return {
    id: state.id,
    status: state.status,
    previousStatus: state.previousStatus,
    settings: state.settings,
    players: state.players,
    enabledCategories: state.enabledCategories,
    currentRound: state.currentRound,
    activePlayerId: state.activePlayerId,
    currentPrompt: state.currentPrompt,
    currentCategory: state.currentCategory,
    usedPromptIds: state.usedPromptIds,
    recentCategories: state.recentCategories,
    recentPlayerIds: state.recentPlayerIds,
    scores: state.scores,
    skipsUsed: state.skipsUsed,
    rounds: state.rounds,
    timerRemaining: state.timerRemaining,
    timerRunning: state.timerRunning,
    lastResult: state.lastResult,
    voteWinnerId: state.voteWinnerId,
    createdAt: state.createdAt,
    updatedAt: state.updatedAt,
  }
}

export const useGameStore = create<GameStore>((set, get) => ({
  ...createSession(),
  ready: false,
  canContinue: false,

  init: async () => {
    const canContinue = await hasResumableSession()
    set({ ready: true, canContinue })
  },

  persist: async () => {
    await saveSession(sessionSlice(get()))
  },

  goHome: () => {
    set({ status: 'HOME' })
    void get().persist()
  },

  openSettings: () =>
    set({
      status: 'SETTINGS',
      previousStatus: get().status === 'SETTINGS' ? get().previousStatus : get().status,
    }),
  openHowToPlay: () =>
    set({
      status: 'HOW_TO_PLAY',
      previousStatus: get().status === 'HOW_TO_PLAY' ? get().previousStatus : get().status,
    }),
  openPackages: () =>
    set({
      status: 'PROMPT_PACKAGES',
      previousStatus: get().status === 'PROMPT_PACKAGES' ? get().previousStatus : get().status,
    }),

  startSetup: () => {
    set({
      ...createSession({
        settings: { ...get().settings },
        status: 'SETUP',
      }),
      ready: true,
      canContinue: get().canContinue,
    })
    void get().persist()
  },

  quickPlay: () => {
    set({
      ...createSession({
        settings: {
          ...DEFAULT_SETTINGS,
          mode: 'casual',
          rounds: 10,
          intensity: 'any',
          soundEnabled: get().settings.soundEnabled,
          vibrationEnabled: get().settings.vibrationEnabled,
        },
        enabledCategories: [...ALL_CATEGORIES],
        status: 'PLAYER_ENTRY',
      }),
      ready: true,
      canContinue: get().canContinue,
    })
    void get().persist()
  },

  continueGame: async () => {
    const session = await loadSession()
    if (!session) {
      set({ canContinue: false, status: 'HOME' })
      return
    }
    const status =
      session.status === 'PAUSED' ? session.previousStatus ?? 'ROULETTE' : session.status
    set({
      ...session,
      status,
      timerRunning: false,
      ready: true,
      canContinue: true,
    })
  },

  setSettings: (patch) => {
    set({ settings: { ...get().settings, ...patch }, updatedAt: Date.now() })
    void get().persist()
  },

  setFeedback: (soundEnabled, vibrationEnabled) => {
    set({
      settings: { ...get().settings, soundEnabled, vibrationEnabled },
    })
    void get().persist()
  },

  setPlayers: (players) => {
    const scores: Record<string, number> = {}
    const skipsUsed: Record<string, number> = {}
    for (const p of players) {
      scores[p.id] = get().scores[p.id] ?? 0
      skipsUsed[p.id] = get().skipsUsed[p.id] ?? 0
    }
    set({ players, scores, skipsUsed })
    void get().persist()
  },

  addPlayer: (name) => {
    const cleaned = normalizeName(name)
    if (!cleaned) return false
    const players = get().players
    if (players.length >= 10) return false
    if (players.some((p) => p.name.toLowerCase() === cleaned.toLowerCase())) return false
    const player: Player = { id: crypto.randomUUID(), name: cleaned }
    set({
      players: [...players, player],
      scores: { ...get().scores, [player.id]: 0 },
      skipsUsed: { ...get().skipsUsed, [player.id]: 0 },
    })
    void get().persist()
    return true
  },

  removePlayer: (id) => {
    if (get().status !== 'PLAYER_ENTRY' && get().players.length <= 3) return
    set({
      players: get().players.filter((p) => p.id !== id),
    })
    void get().persist()
  },

  shufflePlayers: () => {
    const players = [...get().players]
    for (let i = players.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[players[i], players[j]] = [players[j]!, players[i]!]
    }
    set({ players })
    void get().persist()
  },

  setCategories: (categories) => {
    if (categories.length === 0) return
    set({ enabledCategories: categories })
    void get().persist()
  },

  beginGame: async () => {
    set({
      currentRound: 0,
      usedPromptIds: [],
      recentCategories: [],
      recentPlayerIds: [],
      rounds: [],
      lastResult: null,
      scores: Object.fromEntries(get().players.map((p) => [p.id, 0])),
      skipsUsed: Object.fromEntries(get().players.map((p) => [p.id, 0])),
    })
    await get().prepareRoulette()
  },

  prepareRoulette: async () => {
    const state = get()
    if (isGameComplete(state)) {
      set({ status: 'GAME_SUMMARY', timerRunning: false })
      await get().persist()
      return
    }
    const activePlayerId = pickNextPlayerId(
      state.players.map((p) => p.id),
      state.recentPlayerIds,
    )
    set({
      status: 'ROULETTE',
      activePlayerId,
      currentPrompt: null,
      currentCategory: null,
      timerRemaining: null,
      timerRunning: false,
      lastResult: null,
      voteWinnerId: null,
      currentRound: state.currentRound + 1,
    })
    await get().persist()
  },

  spin: async () => {
    const state = get()
    const prompts = await getEnabledPrompts({ categories: state.enabledCategories })
    const result = selectPrompt({
      prompts,
      enabledCategories: state.enabledCategories,
      mode: state.settings.mode,
      playerCount: state.players.length,
      intensity: state.settings.intensity,
      usedPromptIds: state.usedPromptIds,
      recentCategories: state.recentCategories,
      recentPlayerIds: state.recentPlayerIds,
      activePlayerId: state.activePlayerId ?? '',
    })

    if (!result.prompt || !result.category) {
      set({
        status: 'ROULETTE',
        lastResult: {
          success: false,
          skipped: false,
          points: 0,
          message: result.message ?? 'No prompts available. Enable a package or adjust categories.',
        },
      })
      await get().persist()
      return
    }

    playTone(state.settings.soundEnabled, 'spin')
    vibrate(state.settings.vibrationEnabled, [20, 40, 20])
    set({ status: 'SPINNING', currentPrompt: result.prompt, currentCategory: result.category })
    await get().persist()
  },

  finishSpin: (prompt, category) => {
    const state = get()
    const nextStatus: GameStatus = prompt.privateReveal ? 'PRIVATE_REVEAL' : 'PROMPT_REVEAL'
    set({
      status: nextStatus,
      currentPrompt: prompt,
      currentCategory: category,
      usedPromptIds: [...state.usedPromptIds, prompt.id],
      recentCategories: [category, ...state.recentCategories].slice(0, 5),
      recentPlayerIds: [state.activePlayerId!, ...state.recentPlayerIds].filter(Boolean).slice(0, 5),
      timerRemaining: state.settings.timerEnabled ? prompt.timerSeconds ?? null : null,
    })
    playTone(state.settings.soundEnabled, 'reveal')
    void get().persist()
  },

  revealPrivateDone: () => {
    set({ status: 'PROMPT_REVEAL' })
    void get().persist()
  },

  startChallenge: () => {
    const prompt = get().currentPrompt
    set({
      status: 'CHALLENGE_ACTIVE',
      timerRunning: Boolean(get().settings.timerEnabled && prompt?.timerSeconds),
      timerRemaining: get().settings.timerEnabled ? prompt?.timerSeconds ?? null : null,
    })
    void get().persist()
  },

  pauseTimer: () => {
    if (!get().timerRunning && get().status !== 'CHALLENGE_ACTIVE') return
    if (get().status === 'PAUSED') return
    if (get().status !== 'CHALLENGE_ACTIVE') {
      void get().persist()
      return
    }
    set({
      timerRunning: false,
      previousStatus: get().status,
      status: 'PAUSED',
    })
    void get().persist()
  },

  resumeTimer: () => {
    const prev = get().previousStatus ?? 'CHALLENGE_ACTIVE'
    set({ status: prev, timerRunning: prev === 'CHALLENGE_ACTIVE', previousStatus: undefined })
    void get().persist()
  },

  tickTimer: () => {
    const remaining = get().timerRemaining
    if (remaining === null || !get().timerRunning) return
    if (remaining <= 1) {
      set({ timerRemaining: 0, timerRunning: false })
      playTone(get().settings.soundEnabled, 'timeout')
      vibrate(get().settings.vibrationEnabled, [80, 40, 80])
      return
    }
    set({ timerRemaining: remaining - 1 })
  },

  resolveChallenge: (success) => {
    const state = get()
    const prompt = state.currentPrompt
    const category = state.currentCategory
    const playerId = state.activePlayerId
    if (!prompt || !category || !playerId) return

    const needsVote = state.settings.votingEnabled && prompt.requiresVoting && success
    if (needsVote) {
      set({ status: 'VOTING', timerRunning: false })
      void get().persist()
      return
    }

    const event = scoreEventForPrompt(category, success, false)
    const scores = applyScore(state.scores, playerId, event, state.settings.mode)
    const points = (scores[playerId] ?? 0) - (state.scores[playerId] ?? 0)
    set({
      scores,
      status: 'ROUND_RESULT',
      timerRunning: false,
      lastResult: {
        success,
        skipped: false,
        points,
        message: success ? 'Nailed it!' : 'Nice try — next spin awaits.',
      },
      rounds: [
        ...state.rounds,
        {
          roundNumber: state.currentRound,
          playerId,
          promptId: prompt.id,
          category,
          success,
          skipped: false,
          points,
        },
      ],
    })
    playTone(state.settings.soundEnabled, success ? 'success' : 'fail')
    void get().persist()
  },

  submitHostVote: (winnerId) => {
    const state = get()
    const prompt = state.currentPrompt
    const category = state.currentCategory
    const playerId = state.activePlayerId
    if (!prompt || !category || !playerId) return

    const awardedId = winnerId || playerId
    const event = scoreEventForPrompt(category, true, true)
    const scores = applyScore(state.scores, awardedId, event, state.settings.mode)
    const points = (scores[awardedId] ?? 0) - (state.scores[awardedId] ?? 0)

    set({
      scores,
      voteWinnerId: awardedId,
      status: 'ROUND_RESULT',
      timerRunning: false,
      lastResult: {
        success: true,
        skipped: false,
        points,
        message: 'Votes are in!',
      },
      rounds: [
        ...state.rounds,
        {
          roundNumber: state.currentRound,
          playerId: awardedId,
          promptId: prompt.id,
          category,
          success: true,
          skipped: false,
          points,
        },
      ],
    })
    playTone(state.settings.soundEnabled, 'success')
    void get().persist()
  },

  skipPrompt: () => {},

  confirmSkip: async () => {
    const state = get()
    const playerId = state.activePlayerId
    const prompt = state.currentPrompt
    const category = state.currentCategory
    if (!playerId || !prompt || !category) return
    if (!canSkip(state, playerId)) return

    const skipsUsed = {
      ...state.skipsUsed,
      [playerId]: (state.skipsUsed[playerId] ?? 0) + 1,
    }

    set({
      skipsUsed,
      status: 'ROUND_RESULT',
      timerRunning: false,
      lastResult: {
        success: false,
        skipped: true,
        points: 0,
        message: 'Skipped — no points this round.',
      },
      rounds: [
        ...state.rounds,
        {
          roundNumber: state.currentRound,
          playerId,
          promptId: prompt.id,
          category,
          success: false,
          skipped: true,
          points: 0,
        },
      ],
    })
    await get().persist()
  },

  nextRound: async () => {
    await get().prepareRoulette()
  },

  endGame: () => {
    set({ status: 'GAME_SUMMARY', timerRunning: false })
    void get().persist()
  },

  playAgain: async () => {
    const players = get().players
    const settings = get().settings
    const categories = get().enabledCategories
    set({
      ...createSession({
        players,
        settings,
        enabledCategories: categories,
        scores: Object.fromEntries(players.map((p) => [p.id, 0])),
        skipsUsed: Object.fromEntries(players.map((p) => [p.id, 0])),
      }),
      ready: true,
      canContinue: true,
    })
    await get().beginGame()
  },

  newPlayers: () => {
    const settings = get().settings
    set({
      ...createSession({
        settings,
        status: 'PLAYER_ENTRY',
      }),
      ready: true,
    })
    void get().persist()
  },
}))

// re-export clearSession for screens that wipe progress
export { clearSession }
