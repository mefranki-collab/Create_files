import type { PromptDefinition, PromptPackageManifest } from '../../prompts/schema'

export const TEST_PACKAGE: PromptPackageManifest = {
  id: 'extra-sparks',
  name: 'Extra Sparks',
  version: '1.0.0',
  description: 'Tiny local test pack for enable/disable verification.',
  categories: ['quick_questions', 'wild_cards'],
  pricingTier: 'free',
  active: true,
}

export const TEST_PROMPTS: PromptDefinition[] = [
  {
    id: 'extra-qq-1',
    packageId: 'extra-sparks',
    category: 'quick_questions',
    kind: 'question',
    text: 'What is your party superpower?',
    intensity: 'chill',
    modes: ['casual', 'competitive'],
    minPlayers: 3,
    requiresVoting: false,
    privateReveal: false,
  },
  {
    id: 'extra-wc-1',
    packageId: 'extra-sparks',
    category: 'wild_cards',
    kind: 'wild',
    text: 'Everyone high-fives at the same time — or restart.',
    intensity: 'silly',
    modes: ['casual', 'competitive'],
    minPlayers: 3,
    requiresVoting: false,
    privateReveal: false,
  },
]
