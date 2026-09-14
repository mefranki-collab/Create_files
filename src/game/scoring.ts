import type { CategoryId, GameMode } from '../prompts/schema'

export type ScoreEvent =
  | 'vote_win'
  | 'debate_win'
  | 'guess_solve'
  | 'challenge_complete'
  | 'wild_card_win'
  | 'fail'
  | 'skip'

export interface ScoreState {
  [playerId: string]: number
}

export function pointsForEvent(event: ScoreEvent, mode: GameMode): number {
  if (mode !== 'competitive') return 0
  switch (event) {
    case 'vote_win':
    case 'debate_win':
    case 'guess_solve':
    case 'wild_card_win':
      return 2
    case 'challenge_complete':
      return 1
    case 'fail':
    case 'skip':
      return 0
  }
}

export function applyScore(
  scores: ScoreState,
  playerId: string,
  event: ScoreEvent,
  mode: GameMode,
): ScoreState {
  const pts = pointsForEvent(event, mode)
  if (pts === 0) return scores
  return {
    ...scores,
    [playerId]: (scores[playerId] ?? 0) + pts,
  }
}

export function scoreEventForPrompt(
  category: CategoryId,
  success: boolean,
  usedVoting: boolean,
): ScoreEvent {
  if (!success) return 'fail'
  if (category === 'wild_cards') return 'wild_card_win'
  if (category === 'debate_club') return 'debate_win'
  if (category === 'guessing_games') return 'guess_solve'
  if (usedVoting) return 'vote_win'
  return 'challenge_complete'
}

export function standings(scores: ScoreState): Array<{ playerId: string; score: number }> {
  return Object.entries(scores)
    .map(([playerId, score]) => ({ playerId, score }))
    .sort((a, b) => b.score - a.score)
}

export function casualAwards(
  scores: ScoreState,
  players: Array<{ id: string; name: string }>,
  skipsUsed: Record<string, number>,
): Array<{ title: string; playerName: string }> {
  const awards: Array<{ title: string; playerName: string }> = []
  if (players.length === 0) return awards

  const ranked = standings(scores)
  if (ranked[0]) {
    const p = players.find((x) => x.id === ranked[0]!.playerId)
    if (p) awards.push({ title: 'Party MVP', playerName: p.name })
  }

  let maxSkip = -1
  let skipPlayer = players[0]!
  for (const p of players) {
    const s = skipsUsed[p.id] ?? 0
    if (s > maxSkip) {
      maxSkip = s
      skipPlayer = p
    }
  }
  if (maxSkip > 0) {
    awards.push({ title: 'Strategic Skipper', playerName: skipPlayer.name })
  }

  const wildOne = players[Math.floor(players.length / 2)]!
  awards.push({ title: 'Good Vibes', playerName: wildOne.name })

  return awards
}
