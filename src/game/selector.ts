import type { CategoryId, GameMode, Intensity, StoredPrompt } from '../prompts/schema'
import { CATEGORY_META } from '../prompts/schema'

export interface SelectorInput {
  prompts: StoredPrompt[]
  enabledCategories: CategoryId[]
  mode: GameMode
  playerCount: number
  intensity: Intensity | 'any'
  usedPromptIds: string[]
  recentCategories: CategoryId[]
  recentPlayerIds: string[]
  activePlayerId: string
}

export interface SelectorResult {
  prompt: StoredPrompt | null
  category: CategoryId | null
  relaxed: boolean
  message?: string
}

const INTENSITY_ORDER: Intensity[] = ['chill', 'social', 'silly', 'bold']

function intensityOk(prompt: StoredPrompt, intensity: Intensity | 'any', relax: boolean): boolean {
  if (intensity === 'any') return true
  if (prompt.intensity === intensity) return true
  if (!relax) return false
  const idx = INTENSITY_ORDER.indexOf(intensity)
  const pIdx = INTENSITY_ORDER.indexOf(prompt.intensity)
  return Math.abs(idx - pIdx) <= 1
}

function categoryStreakBlocked(category: CategoryId, recent: CategoryId[]): boolean {
  if (recent.length < 2) return false
  return recent[0] === category && recent[1] === category
}

function weightedPick<T>(items: T[], weightFn: (item: T) => number, random = Math.random): T | null {
  if (items.length === 0) return null
  const weights = items.map(weightFn)
  const total = weights.reduce((a, b) => a + b, 0)
  if (total <= 0) return items[Math.floor(random() * items.length)] ?? null
  let r = random() * total
  for (let i = 0; i < items.length; i++) {
    r -= weights[i]!
    if (r <= 0) return items[i]!
  }
  return items[items.length - 1]!
}

export function selectPrompt(input: SelectorInput, random = Math.random): SelectorResult {
  const used = new Set(input.usedPromptIds)
  const base = input.prompts.filter(
    (p) =>
      input.enabledCategories.includes(p.category) &&
      p.modes.includes(input.mode) &&
      p.minPlayers <= input.playerCount &&
      (p.maxPlayers === undefined || p.maxPlayers >= input.playerCount),
  )

  if (base.length === 0) {
    return {
      prompt: null,
      category: null,
      relaxed: false,
      message: 'No prompts available. Enable a package or adjust categories.',
    }
  }

  const attempts: Array<{ relaxIntensity: boolean; allowRecentCategory: boolean; allowUsed: boolean }> = [
    { relaxIntensity: false, allowRecentCategory: false, allowUsed: false },
    { relaxIntensity: true, allowRecentCategory: false, allowUsed: false },
    { relaxIntensity: true, allowRecentCategory: true, allowUsed: false },
    { relaxIntensity: true, allowRecentCategory: true, allowUsed: true },
  ]

  for (const attempt of attempts) {
    let pool = base.filter((p) => intensityOk(p, input.intensity, attempt.relaxIntensity))
    if (!attempt.allowUsed) {
      pool = pool.filter((p) => !used.has(p.id))
    }

    const categories = Array.from(
      new Set(
        pool
          .map((p) => p.category)
          .filter((c) => attempt.allowRecentCategory || !categoryStreakBlocked(c, input.recentCategories)),
      ),
    )

    if (categories.length === 0) continue

    const category = weightedPick(
      categories,
      (c) => CATEGORY_META[c].weight,
      random,
    )
    if (!category) continue

    const categoryPool = pool.filter((p) => p.category === category)
    if (categoryPool.length === 0) continue

    const prompt = categoryPool[Math.floor(random() * categoryPool.length)]!
    return {
      prompt,
      category,
      relaxed: attempt.relaxIntensity || attempt.allowRecentCategory || attempt.allowUsed,
    }
  }

  const fallback = base.find((p) => !used.has(p.id)) ?? base[0]!
  return {
    prompt: fallback,
    category: fallback.category,
    relaxed: true,
    message: 'Used a safe fallback prompt.',
  }
}

export function pickNextPlayerId(
  playerIds: string[],
  recentPlayerIds: string[],
  random = Math.random,
): string {
  if (playerIds.length === 0) return ''
  const blocked =
    recentPlayerIds.length >= 2 && recentPlayerIds[0] === recentPlayerIds[1]
      ? recentPlayerIds[0]
      : null
  const eligible = blocked ? playerIds.filter((id) => id !== blocked) : playerIds
  const pool = eligible.length > 0 ? eligible : playerIds
  return pool[Math.floor(random() * pool.length)]!
}
