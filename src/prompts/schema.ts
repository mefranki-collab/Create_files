/** Shared types for prompts, categories, and packages */

export type CategoryId =
  | 'quick_questions'
  | 'debate_club'
  | 'speed_round'
  | 'act_it_out'
  | 'guessing_games'
  | 'group_challenges'
  | 'wild_cards'

export type Intensity = 'chill' | 'social' | 'silly' | 'bold'

export type GameMode = 'casual' | 'competitive'

export type PricingTier = 'free' | 'paid'

export type PromptKind =
  | 'question'
  | 'debate'
  | 'speed'
  | 'act'
  | 'guess'
  | 'group'
  | 'wild'

export interface PromptPackageManifest {
  id: string
  name: string
  version: string
  description: string
  categories: CategoryId[]
  pricingTier: PricingTier
  active: boolean
  promptCount?: number
}

export interface PromptDefinition {
  id: string
  packageId: string
  category: CategoryId
  kind: PromptKind
  text: string
  intensity: Intensity
  modes: GameMode[]
  minPlayers: number
  maxPlayers?: number
  timerSeconds?: number
  requiresVoting: boolean
  privateReveal: boolean
  tags?: string[]
}

export interface InstalledPackage extends PromptPackageManifest {
  enabled: boolean
  installedAt: number
  enabledCategories: CategoryId[]
}

export interface StoredPrompt extends PromptDefinition {
  enabled: boolean
}

export const CATEGORY_META: Record<
  CategoryId,
  {
    id: CategoryId
    label: string
    shortLabel: string
    icon: string
    color: string
    bg: string
    weight: number
    description: string
  }
> = {
  quick_questions: {
    id: 'quick_questions',
    label: 'Quick Questions',
    shortLabel: 'Questions',
    icon: '💬',
    color: '#2563EB',
    bg: '#DBEAFE',
    weight: 1.2,
    description: 'Fast icebreakers and fun opinions',
  },
  debate_club: {
    id: 'debate_club',
    label: 'Debate Club',
    shortLabel: 'Debate',
    icon: '⚖️',
    color: '#7C3AED',
    bg: '#EDE9FE',
    weight: 1,
    description: 'Pick a side and convince the room',
  },
  speed_round: {
    id: 'speed_round',
    label: 'Speed Round',
    shortLabel: 'Speed',
    icon: '⚡',
    color: '#F59E0B',
    bg: '#FEF3C7',
    weight: 1.1,
    description: 'Beat the clock with rapid answers',
  },
  act_it_out: {
    id: 'act_it_out',
    label: 'Act It Out',
    shortLabel: 'Act',
    icon: '🎭',
    color: '#EC4899',
    bg: '#FCE7F3',
    weight: 1,
    description: 'Charades-style silent performances',
  },
  guessing_games: {
    id: 'guessing_games',
    label: 'Guessing Games',
    shortLabel: 'Guess',
    icon: '🔮',
    color: '#14B8A6',
    bg: '#CCFBF1',
    weight: 1,
    description: 'Hints, riddles, and mystery solves',
  },
  group_challenges: {
    id: 'group_challenges',
    label: 'Group Challenges',
    shortLabel: 'Group',
    icon: '🤝',
    color: '#F97316',
    bg: '#FFEDD5',
    weight: 0.9,
    description: 'Everyone jumps in together',
  },
  wild_cards: {
    id: 'wild_cards',
    label: 'Wild Cards',
    shortLabel: 'Wild',
    icon: '🎲',
    color: '#EF4444',
    bg: '#FEE2E2',
    weight: 0.8,
    description: 'Chaotic twists and surprise rules',
  },
}

export const ALL_CATEGORIES = Object.keys(CATEGORY_META) as CategoryId[]
