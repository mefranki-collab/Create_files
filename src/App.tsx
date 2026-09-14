import { useEffect } from 'react'
import { useGameStore } from './game/store'
import { ensureCorePackageSeeded } from './prompts/registry'
import { HomeScreen } from './screens/HomeScreen'
import { SetupScreen } from './screens/SetupScreen'
import { PlayerEntryScreen } from './screens/PlayerEntryScreen'
import { CategorySelectionScreen } from './screens/CategorySelectionScreen'
import { RouletteScreen } from './screens/RouletteScreen'
import {
  ChallengeActiveScreen,
  PrivateRevealScreen,
  PromptRevealScreen,
} from './screens/ChallengeScreens'
import { GameSummaryScreen, RoundResultScreen, VotingScreen } from './screens/ResultScreens'
import {
  HowToPlayScreen,
  PromptPackagesScreen,
  SettingsScreen,
} from './screens/SettingsScreens'

export default function App() {
  const status = useGameStore((s) => s.status)
  const ready = useGameStore((s) => s.ready)
  const init = useGameStore((s) => s.init)
  const persist = useGameStore((s) => s.persist)
  const pauseTimer = useGameStore((s) => s.pauseTimer)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      await ensureCorePackageSeeded()
      if (!cancelled) await init()
    })()
    return () => {
      cancelled = true
    }
  }, [init])

  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === 'hidden') {
        pauseTimer()
        void persist()
      }
    }
    window.addEventListener('pagehide', () => void persist())
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.removeEventListener('pagehide', () => void persist())
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [persist, pauseTimer])

  if (!ready) {
    return (
      <div className="flex min-h-full items-center justify-center font-display text-xl font-bold text-party-pink">
        Loading the party…
      </div>
    )
  }

  switch (status) {
    case 'HOME':
      return <HomeScreen />
    case 'SETUP':
      return <SetupScreen />
    case 'PLAYER_ENTRY':
      return <PlayerEntryScreen />
    case 'CATEGORY_SELECTION':
      return <CategorySelectionScreen />
    case 'ROULETTE':
    case 'SPINNING':
      return <RouletteScreen />
    case 'PRIVATE_REVEAL':
      return <PrivateRevealScreen />
    case 'PROMPT_REVEAL':
      return <PromptRevealScreen />
    case 'CHALLENGE_ACTIVE':
    case 'PAUSED':
      return <ChallengeActiveScreen />
    case 'VOTING':
      return <VotingScreen />
    case 'ROUND_RESULT':
      return <RoundResultScreen />
    case 'GAME_SUMMARY':
      return <GameSummaryScreen />
    case 'SETTINGS':
      return <SettingsScreen />
    case 'HOW_TO_PLAY':
      return <HowToPlayScreen />
    case 'PROMPT_PACKAGES':
      return <PromptPackagesScreen />
    default:
      return <HomeScreen />
  }
}
