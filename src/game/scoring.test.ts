import { describe, expect, it } from 'vitest'
import { applyScore, pointsForEvent, scoreEventForPrompt, standings } from './scoring'

describe('scoring', () => {
  it('awards competitive points per event type', () => {
    expect(pointsForEvent('vote_win', 'competitive')).toBe(2)
    expect(pointsForEvent('debate_win', 'competitive')).toBe(2)
    expect(pointsForEvent('guess_solve', 'competitive')).toBe(2)
    expect(pointsForEvent('wild_card_win', 'competitive')).toBe(2)
    expect(pointsForEvent('challenge_complete', 'competitive')).toBe(1)
    expect(pointsForEvent('challenge_complete', 'casual')).toBe(0)
  })

  it('maps categories to score events', () => {
    expect(scoreEventForPrompt('debate_club', true, false)).toBe('debate_win')
    expect(scoreEventForPrompt('guessing_games', true, false)).toBe('guess_solve')
    expect(scoreEventForPrompt('wild_cards', true, false)).toBe('wild_card_win')
    expect(scoreEventForPrompt('speed_round', true, true)).toBe('vote_win')
    expect(scoreEventForPrompt('speed_round', true, false)).toBe('challenge_complete')
    expect(scoreEventForPrompt('speed_round', false, false)).toBe('fail')
  })

  it('applies scores immutably and ranks standings', () => {
    const next = applyScore({ a: 1 }, 'a', 'vote_win', 'competitive')
    expect(next).toEqual({ a: 3 })
    expect(standings({ b: 2, a: 5, c: 2 })[0]?.playerId).toBe('a')
  })
})
