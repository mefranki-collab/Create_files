import { describe, expect, it } from 'vitest'
import { selectPrompt, pickNextPlayerId } from '../game/selector'
import type { StoredPrompt } from '../prompts/schema'

function prompt(partial: Partial<StoredPrompt> & Pick<StoredPrompt, 'id' | 'category'>): StoredPrompt {
  return {
    packageId: 'core',
    kind: 'question',
    text: 'test',
    intensity: 'chill',
    modes: ['casual', 'competitive'],
    minPlayers: 3,
    requiresVoting: false,
    privateReveal: false,
    enabled: true,
    ...partial,
  }
}

describe('selectPrompt', () => {
  const prompts: StoredPrompt[] = [
    prompt({ id: 'a', category: 'quick_questions' }),
    prompt({ id: 'b', category: 'debate_club', intensity: 'bold' }),
    prompt({ id: 'c', category: 'speed_round' }),
    prompt({ id: 'd', category: 'wild_cards', intensity: 'silly' }),
  ]

  it('avoids used prompts and respects enabled categories', () => {
    const result = selectPrompt(
      {
        prompts,
        enabledCategories: ['quick_questions', 'speed_round'],
        mode: 'casual',
        playerCount: 4,
        intensity: 'any',
        usedPromptIds: ['a'],
        recentCategories: [],
        recentPlayerIds: [],
        activePlayerId: 'p1',
      },
      () => 0.1,
    )
    expect(result.prompt).not.toBeNull()
    expect(result.prompt?.id).not.toBe('a')
    expect(['quick_questions', 'speed_round']).toContain(result.category)
  })

  it('avoids same category three times in a row when possible', () => {
    const many = Array.from({ length: 10 }, (_, i) =>
      prompt({
        id: `qq-${i}`,
        category: 'quick_questions',
      }),
    ).concat(
      Array.from({ length: 10 }, (_, i) =>
        prompt({
          id: `sp-${i}`,
          category: 'speed_round',
        }),
      ),
    )

    const result = selectPrompt(
      {
        prompts: many,
        enabledCategories: ['quick_questions', 'speed_round'],
        mode: 'casual',
        playerCount: 4,
        intensity: 'any',
        usedPromptIds: [],
        recentCategories: ['quick_questions', 'quick_questions'],
        recentPlayerIds: [],
        activePlayerId: 'p1',
      },
      () => 0.01,
    )
    expect(result.category).toBe('speed_round')
  })

  it('returns a message when pool is empty', () => {
    const result = selectPrompt({
      prompts: [],
      enabledCategories: ['wild_cards'],
      mode: 'competitive',
      playerCount: 3,
      intensity: 'chill',
      usedPromptIds: [],
      recentCategories: [],
      recentPlayerIds: [],
      activePlayerId: 'p1',
    })
    expect(result.prompt).toBeNull()
    expect(result.message).toMatch(/No prompts/)
  })
})

describe('pickNextPlayerId', () => {
  it('avoids the same player more than twice in a row', () => {
    const id = pickNextPlayerId(['a', 'b', 'c'], ['a', 'a'], () => 0)
    expect(id).not.toBe('a')
  })
})
