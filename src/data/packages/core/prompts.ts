import type { CategoryId, PromptDefinition, PromptPackageManifest } from '../../../prompts/schema'

export const CORE_PACKAGE: PromptPackageManifest = {
  id: 'core',
  name: 'Core Party Pack',
  version: '1.0.0',
  description: 'Free starter pack with ~150 prompts across all seven categories.',
  categories: [
    'quick_questions',
    'debate_club',
    'speed_round',
    'act_it_out',
    'guessing_games',
    'group_challenges',
    'wild_cards',
  ],
  pricingTier: 'free',
  active: true,
}

type Draft = Omit<PromptDefinition, 'id' | 'packageId'> & { slug: string }

function pack(drafts: Draft[]): PromptDefinition[] {
  return drafts.map((d) => {
    const { slug, ...rest } = d
    return {
      ...rest,
      id: `core-${slug}`,
      packageId: 'core',
    }
  })
}

const quickQuestions: Draft[] = [
  { slug: 'qq-01', category: 'quick_questions', kind: 'question', text: 'What snack would you defend in a court of law?', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-02', category: 'quick_questions', kind: 'question', text: 'Which kitchen appliance has the best personality?', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-03', category: 'quick_questions', kind: 'question', text: 'What emoji best describes your week?', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-04', category: 'quick_questions', kind: 'question', text: 'If your laugh had a soundtrack, what song is it?', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-05', category: 'quick_questions', kind: 'question', text: 'What is your most controversial pizza topping?', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false },
  { slug: 'qq-06', category: 'quick_questions', kind: 'question', text: 'Name a movie you pretend to have seen.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-07', category: 'quick_questions', kind: 'question', text: 'What childhood rule would you bring back as an adult?', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-08', category: 'quick_questions', kind: 'question', text: 'Which friend here would survive a zombie apocalypse?', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false },
  { slug: 'qq-09', category: 'quick_questions', kind: 'question', text: 'What is the weirdest compliment you have ever received?', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-10', category: 'quick_questions', kind: 'question', text: 'If your phone could only open one app forever, which one?', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-11', category: 'quick_questions', kind: 'question', text: 'What fictional world would you visit for one weekend?', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-12', category: 'quick_questions', kind: 'question', text: 'Which season are you emotionally?', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-13', category: 'quick_questions', kind: 'question', text: 'What is your go-to karaoke song (no judgment)?', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-14', category: 'quick_questions', kind: 'question', text: 'Invent a holiday that only this group would celebrate.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false },
  { slug: 'qq-15', category: 'quick_questions', kind: 'question', text: 'What is a skill you claim to have but rarely prove?', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-16', category: 'quick_questions', kind: 'question', text: 'Which animal would narrate your autobiography?', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-17', category: 'quick_questions', kind: 'question', text: 'What is the most "you" restaurant order?', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-18', category: 'quick_questions', kind: 'question', text: 'If you had a warning label, what would it say?', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-19', category: 'quick_questions', kind: 'question', text: 'What trend from the past should make a comeback?', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-20', category: 'quick_questions', kind: 'question', text: 'Describe your vibe today as a weather report.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-21', category: 'quick_questions', kind: 'question', text: 'What is one thing you are secretly competitive about?', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-22', category: 'quick_questions', kind: 'question', text: 'Which celebrity would you trust with your house plants?', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'qq-23', category: 'quick_questions', kind: 'question', text: 'What would your personal theme song be for entering a room?', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
]

const debateClub: Draft[] = [
  { slug: 'db-01', category: 'debate_club', kind: 'debate', text: 'Hot dogs are sandwiches. Argue your side.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 60 },
  { slug: 'db-02', category: 'debate_club', kind: 'debate', text: 'Is cereal a soup? Defend your verdict.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 60 },
  { slug: 'db-03', category: 'debate_club', kind: 'debate', text: 'Morning people vs night owls — who has it better?', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 90 },
  { slug: 'db-04', category: 'debate_club', kind: 'debate', text: 'Pineapple on pizza: criminal or genius?', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 60 },
  { slug: 'db-05', category: 'debate_club', kind: 'debate', text: 'Books vs movies — which tells stories better?', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 90 },
  { slug: 'db-06', category: 'debate_club', kind: 'debate', text: 'Is it worse to be always early or always late?', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 60 },
  { slug: 'db-07', category: 'debate_club', kind: 'debate', text: 'Cats or dogs as superior roommates?', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 60 },
  { slug: 'db-08', category: 'debate_club', kind: 'debate', text: 'Should adults still have bedtimes?', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 60 },
  { slug: 'db-09', category: 'debate_club', kind: 'debate', text: 'Texting first: strength or weakness?', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 60 },
  { slug: 'db-10', category: 'debate_club', kind: 'debate', text: 'Is a hot dog a taco in disguise?', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 45 },
  { slug: 'db-11', category: 'debate_club', kind: 'debate', text: 'Group chats: mute forever or reply to everything?', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 60 },
  { slug: 'db-12', category: 'debate_club', kind: 'debate', text: 'Would you rather have unlimited snacks or unlimited naps?', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 45 },
  { slug: 'db-13', category: 'debate_club', kind: 'debate', text: 'Is karaoke more fun when you are bad at singing?', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 60 },
  { slug: 'db-14', category: 'debate_club', kind: 'debate', text: 'Should weekends start on Thursday?', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 45 },
  { slug: 'db-15', category: 'debate_club', kind: 'debate', text: 'Board games or video games for party night?', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 60 },
  { slug: 'db-16', category: 'debate_club', kind: 'debate', text: 'Is it acceptable to wear pajamas in public?', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 45 },
  { slug: 'db-17', category: 'debate_club', kind: 'debate', text: 'One perfect playlist forever, or shuffle chaos forever?', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 60 },
  { slug: 'db-18', category: 'debate_club', kind: 'debate', text: 'Are spoilers ever okay?', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 60 },
  { slug: 'db-19', category: 'debate_club', kind: 'debate', text: 'Is it better to be funny or reliable?', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 90 },
  { slug: 'db-20', category: 'debate_club', kind: 'debate', text: 'Should every restaurant ban phones at the table?', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 60 },
]

const speedRound: Draft[] = [
  { slug: 'sr-01', category: 'speed_round', kind: 'speed', text: 'Name 8 animals that start with B. Go!', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 30 },
  { slug: 'sr-02', category: 'speed_round', kind: 'speed', text: 'List 10 things in this room in 20 seconds.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 20 },
  { slug: 'sr-03', category: 'speed_round', kind: 'speed', text: 'Say 7 ice cream flavors without repeating.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 25 },
  { slug: 'sr-04', category: 'speed_round', kind: 'speed', text: 'Rapid-fire: name a country for every letter A–G.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 35 },
  { slug: 'sr-05', category: 'speed_round', kind: 'speed', text: 'List as many movie titles with "the" as you can.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 30 },
  { slug: 'sr-06', category: 'speed_round', kind: 'speed', text: 'Name 6 breakfast foods while hopping on one foot.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 25 },
  { slug: 'sr-07', category: 'speed_round', kind: 'speed', text: 'Count backward from 30 by 3s out loud.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 30 },
  { slug: 'sr-08', category: 'speed_round', kind: 'speed', text: 'Name 5 songs from different decades. Fast!', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 30 },
  { slug: 'sr-09', category: 'speed_round', kind: 'speed', text: 'List 8 jobs that require a uniform.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 30 },
  { slug: 'sr-10', category: 'speed_round', kind: 'speed', text: 'Say the alphabet skipping every other letter.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 20 },
  { slug: 'sr-11', category: 'speed_round', kind: 'speed', text: 'Name 10 kitchen utensils before time runs out.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 25 },
  { slug: 'sr-12', category: 'speed_round', kind: 'speed', text: 'Rapid compliments: give each player one unique compliment.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 40 },
  { slug: 'sr-13', category: 'speed_round', kind: 'speed', text: 'List 6 board games without saying Monopoly.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 25 },
  { slug: 'sr-14', category: 'speed_round', kind: 'speed', text: 'Name colors for 20 seconds — no repeats.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 20 },
  { slug: 'sr-15', category: 'speed_round', kind: 'speed', text: 'Recite a tongue twister three times cleanly.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 25 },
  { slug: 'sr-16', category: 'speed_round', kind: 'speed', text: 'Name 5 Olympic sports while marching in place.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 25 },
  { slug: 'sr-17', category: 'speed_round', kind: 'speed', text: 'List as many pizza toppings as possible.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 20 },
  { slug: 'sr-18', category: 'speed_round', kind: 'speed', text: 'Say 8 synonyms for "happy" quickly.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 30 },
  { slug: 'sr-19', category: 'speed_round', kind: 'speed', text: 'Name every player\'s shoe color in reverse order.', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 20 },
  { slug: 'sr-20', category: 'speed_round', kind: 'speed', text: 'List 7 things you would pack for a surprise trip.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 30 },
  { slug: 'sr-21', category: 'speed_round', kind: 'speed', text: 'Count how many windows you can see — announce each.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 20 },
]

const actItOut: Draft[] = [
  { slug: 'ao-01', category: 'act_it_out', kind: 'act', text: 'Mime making the world\'s messiest sandwich.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 60 },
  { slug: 'ao-02', category: 'act_it_out', kind: 'act', text: 'Act out a cat stuck in a cardboard box.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 45 },
  { slug: 'ao-03', category: 'act_it_out', kind: 'act', text: 'Silently perform "losing your keys before a date."', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 60 },
  { slug: 'ao-04', category: 'act_it_out', kind: 'act', text: 'Mime a penguin trying to open a jar.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 45 },
  { slug: 'ao-05', category: 'act_it_out', kind: 'act', text: 'Act out landing an airplane as a brand-new pilot.', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 60 },
  { slug: 'ao-06', category: 'act_it_out', kind: 'act', text: 'Mime brushing your teeth during an earthquake.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 45 },
  { slug: 'ao-07', category: 'act_it_out', kind: 'act', text: 'Silently show "waiting for Wi-Fi to reconnect."', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 45 },
  { slug: 'ao-08', category: 'act_it_out', kind: 'act', text: 'Act out a robot learning to dance.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 60 },
  { slug: 'ao-09', category: 'act_it_out', kind: 'act', text: 'Mime assembling IKEA furniture with missing pieces.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 60 },
  { slug: 'ao-10', category: 'act_it_out', kind: 'act', text: 'Act out being a superhero with a useless power.', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 60 },
  { slug: 'ao-11', category: 'act_it_out', kind: 'act', text: 'Silently perform making coffee in zero gravity.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 45 },
  { slug: 'ao-12', category: 'act_it_out', kind: 'act', text: 'Mime a tourist lost in a giant mall.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 60 },
  { slug: 'ao-13', category: 'act_it_out', kind: 'act', text: 'Act out a squirrel deciding which nut to bury.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 45 },
  { slug: 'ao-14', category: 'act_it_out', kind: 'act', text: 'Silently show "first day at a silent disco."', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 60 },
  { slug: 'ao-15', category: 'act_it_out', kind: 'act', text: 'Mime catching an invisible butterfly.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 45 },
  { slug: 'ao-16', category: 'act_it_out', kind: 'act', text: 'Act out a chef presenting a disastrous dish proudly.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 60 },
  { slug: 'ao-17', category: 'act_it_out', kind: 'act', text: 'Silently perform unlocking a phone with wet hands.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 40 },
  { slug: 'ao-18', category: 'act_it_out', kind: 'act', text: 'Mime walking a pack of invisible dogs.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 60 },
  { slug: 'ao-19', category: 'act_it_out', kind: 'act', text: 'Act out being stuck in slow-motion.', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 45 },
  { slug: 'ao-20', category: 'act_it_out', kind: 'act', text: 'Silently show "trying to fold a fitted sheet."', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: true, timerSeconds: 60 },
]

const guessingGames: Draft[] = [
  { slug: 'gg-01', category: 'guessing_games', kind: 'guess', text: 'Think of a kitchen item. Give 3 one-word clues — group guesses.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 60 },
  { slug: 'gg-02', category: 'guessing_games', kind: 'guess', text: 'Describe a famous movie using only food metaphors.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 90 },
  { slug: 'gg-03', category: 'guessing_games', kind: 'guess', text: 'I am thinking of a holiday. Answer yes/no questions only.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 90 },
  { slug: 'gg-04', category: 'guessing_games', kind: 'guess', text: 'Give rhyming clues for a sport until someone guesses.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 60 },
  { slug: 'gg-05', category: 'guessing_games', kind: 'guess', text: 'Describe a celebrity as if they were a household appliance.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 75 },
  { slug: 'gg-06', category: 'guessing_games', kind: 'guess', text: 'Secret animal: make only the sound — group guesses.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: true, timerSeconds: 45 },
  { slug: 'gg-07', category: 'guessing_games', kind: 'guess', text: 'Clue a city using only weather and food.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 60 },
  { slug: 'gg-08', category: 'guessing_games', kind: 'guess', text: 'Hint a song title without saying any word from it.', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 60 },
  { slug: 'gg-09', category: 'guessing_games', kind: 'guess', text: 'Pick an object nearby. Clue it with five unrelated words.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 60 },
  { slug: 'gg-10', category: 'guessing_games', kind: 'guess', text: 'Describe a fairy tale using modern slang only.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 90 },
  { slug: 'gg-11', category: 'guessing_games', kind: 'guess', text: 'Think of a job. Act it for 5 seconds, then clue verbally.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: true, timerSeconds: 60 },
  { slug: 'gg-12', category: 'guessing_games', kind: 'guess', text: 'Guess the player: host describes someone\'s weekend vibe.', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 45 },
  { slug: 'gg-13', category: 'guessing_games', kind: 'guess', text: 'Riddle: invent a riddle about something in this room.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 90 },
  { slug: 'gg-14', category: 'guessing_games', kind: 'guess', text: 'Clue a fruit using only emotions.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 45 },
  { slug: 'gg-15', category: 'guessing_games', kind: 'guess', text: 'Describe a board game without naming pieces or the title.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 75 },
  { slug: 'gg-16', category: 'guessing_games', kind: 'guess', text: 'Secret number 1–20: give "hot/cold" after each guess.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: true, timerSeconds: 60 },
  { slug: 'gg-17', category: 'guessing_games', kind: 'guess', text: 'Hint a TV show using only three emoji descriptions.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 60 },
  { slug: 'gg-18', category: 'guessing_games', kind: 'guess', text: 'Describe a vehicle as if it were a person\'s personality.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 60 },
  { slug: 'gg-19', category: 'guessing_games', kind: 'guess', text: 'Clue a childhood toy with one sentence per turn.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 75 },
  { slug: 'gg-20', category: 'guessing_games', kind: 'guess', text: 'Pick a color. Group asks questions; you can only mime answers.', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: true, timerSeconds: 60 },
  { slug: 'gg-21', category: 'guessing_games', kind: 'guess', text: 'Describe a planet using only vacation brochure language.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 75 },
]

const groupChallenges: Draft[] = [
  { slug: 'gc-01', category: 'group_challenges', kind: 'group', text: 'Build the tallest free-standing tower from phone cases and cups.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 90 },
  { slug: 'gc-02', category: 'group_challenges', kind: 'group', text: 'Everyone hums the same song — first to name it wins for the group.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 60 },
  { slug: 'gc-03', category: 'group_challenges', kind: 'group', text: 'Create a 4-beat clap rhythm and pass it around twice.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 60 },
  { slug: 'gc-04', category: 'group_challenges', kind: 'group', text: 'Line up by birthday without speaking.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 45 },
  { slug: 'gc-05', category: 'group_challenges', kind: 'group', text: 'Make a group sculpture using only standing poses.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 60 },
  { slug: 'gc-06', category: 'group_challenges', kind: 'group', text: 'Tell a story one word at a time — full circle twice.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 90 },
  { slug: 'gc-07', category: 'group_challenges', kind: 'group', text: 'Invent a team handshake in under a minute.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 60 },
  { slug: 'gc-08', category: 'group_challenges', kind: 'group', text: 'Everyone balances on one foot until only one remains.', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 60 },
  { slug: 'gc-09', category: 'group_challenges', kind: 'group', text: 'Collect 5 unique blue items from the room as a team.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 45 },
  { slug: 'gc-10', category: 'group_challenges', kind: 'group', text: 'Sing "Happy Birthday" in a round — no laughing allowed.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 60 },
  { slug: 'gc-11', category: 'group_challenges', kind: 'group', text: 'Mirror the host\'s silly walk across the room.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 45 },
  { slug: 'gc-12', category: 'group_challenges', kind: 'group', text: 'Count to 20 as a group — anyone saying the same number restarts.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 90 },
  { slug: 'gc-13', category: 'group_challenges', kind: 'group', text: 'Create a newspaper headline about tonight\'s party.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 60 },
  { slug: 'gc-14', category: 'group_challenges', kind: 'group', text: 'Form letters of the alphabet with your bodies for P-A-R-T-Y.', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 90 },
  { slug: 'gc-15', category: 'group_challenges', kind: 'group', text: 'Pass an imaginary hot potato — last holder invents a cheer.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 45 },
  { slug: 'gc-16', category: 'group_challenges', kind: 'group', text: 'Everyone shares one gratitude in under 5 seconds each.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 60 },
  { slug: 'gc-17', category: 'group_challenges', kind: 'group', text: 'Build a human tunnel and send one player through.', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 4, requiresVoting: false, privateReveal: false, timerSeconds: 60 },
  { slug: 'gc-18', category: 'group_challenges', kind: 'group', text: 'Sync a 5-second freeze pose when the host says "snap!"', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 40 },
  { slug: 'gc-19', category: 'group_challenges', kind: 'group', text: 'Name a shared memory — improve the story as a circle.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 90 },
  { slug: 'gc-20', category: 'group_challenges', kind: 'group', text: 'Quietest group wins: communicate a plan without words for 30s.', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 45 },
]

const wildCards: Draft[] = [
  { slug: 'wc-01', category: 'wild_cards', kind: 'wild', text: 'Swap seats with the person to your left, then invent a new nickname for them.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false },
  { slug: 'wc-02', category: 'wild_cards', kind: 'wild', text: 'Speak only in questions for the next two turns.', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'wc-03', category: 'wild_cards', kind: 'wild', text: 'Everyone must clap whenever someone says "the."', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 60 },
  { slug: 'wc-04', category: 'wild_cards', kind: 'wild', text: 'You are the hype DJ: remix the last answer as a rap line.', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false },
  { slug: 'wc-05', category: 'wild_cards', kind: 'wild', text: 'Pick a player to be your echo for this round.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'wc-06', category: 'wild_cards', kind: 'wild', text: 'Wild rule: no pointing for the next minute — elbow only.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 60 },
  { slug: 'wc-07', category: 'wild_cards', kind: 'wild', text: 'Give the next spinner a dramatic movie trailer voice intro.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false },
  { slug: 'wc-08', category: 'wild_cards', kind: 'wild', text: 'Trade one accessory (or imaginary crown) with someone.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'wc-09', category: 'wild_cards', kind: 'wild', text: 'Everyone stands until the next challenge ends.', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'wc-10', category: 'wild_cards', kind: 'wild', text: 'Invent a superstition the group must follow this round.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false },
  { slug: 'wc-11', category: 'wild_cards', kind: 'wild', text: 'You may steal one skip from another player (if they have one).', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'wc-12', category: 'wild_cards', kind: 'wild', text: 'Narrate your own actions in third person for 30 seconds.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false, timerSeconds: 30 },
  { slug: 'wc-13', category: 'wild_cards', kind: 'wild', text: 'Choose the next category instead of spinning.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'wc-14', category: 'wild_cards', kind: 'wild', text: 'Double or nothing: do the next challenge with a partner.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false },
  { slug: 'wc-15', category: 'wild_cards', kind: 'wild', text: 'Start a slow-motion wave that must travel the whole group.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'wc-16', category: 'wild_cards', kind: 'wild', text: 'Compliment storm: each player gives you a one-word compliment.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'wc-17', category: 'wild_cards', kind: 'wild', text: 'You become the temporary host — call the next vote.', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'wc-18', category: 'wild_cards', kind: 'wild', text: 'Whisper-only mode until the next roulette spin.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'wc-19', category: 'wild_cards', kind: 'wild', text: 'Draw a mustache on your finger and keep it for two rounds.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'wc-20', category: 'wild_cards', kind: 'wild', text: 'Chaos card: reverse player order for the rest of the game.', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'wc-21', category: 'wild_cards', kind: 'wild', text: 'Award a cardboard medal (or napkin trophy) to someone.', intensity: 'chill', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false },
  { slug: 'wc-22', category: 'wild_cards', kind: 'wild', text: 'Make up a commercial for the last prompt in 20 seconds.', intensity: 'social', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 20 },
  { slug: 'wc-23', category: 'wild_cards', kind: 'wild', text: 'Everyone must use a silly accent for the next answer.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'wc-24', category: 'wild_cards', kind: 'wild', text: 'Wildcard judge: you alone decide the next challenge success.', intensity: 'bold', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: false, privateReveal: false },
  { slug: 'wc-25', category: 'wild_cards', kind: 'wild', text: 'Lead a 10-second silent dance party — everyone must join.', intensity: 'silly', modes: ['casual', 'competitive'], minPlayers: 3, requiresVoting: true, privateReveal: false, timerSeconds: 10 },
]

export const CORE_PROMPTS: PromptDefinition[] = pack([
  ...quickQuestions,
  ...debateClub,
  ...speedRound,
  ...actItOut,
  ...guessingGames,
  ...groupChallenges,
  ...wildCards,
])

export function countByCategory(): Record<CategoryId, number> {
  const counts = {} as Record<CategoryId, number>
  for (const p of CORE_PROMPTS) {
    counts[p.category] = (counts[p.category] ?? 0) + 1
  }
  return counts
}
