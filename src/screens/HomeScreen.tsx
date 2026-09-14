import { Button } from '../components/Button'
import { Shell } from '../components/Shell'
import { useGameStore } from '../game/store'

export function HomeScreen() {
  const startSetup = useGameStore((s) => s.startSetup)
  const quickPlay = useGameStore((s) => s.quickPlay)
  const continueGame = useGameStore((s) => s.continueGame)
  const canContinue = useGameStore((s) => s.canContinue)
  const openHowToPlay = useGameStore((s) => s.openHowToPlay)
  const openSettings = useGameStore((s) => s.openSettings)

  return (
    <Shell>
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <div className="mb-2 text-5xl" aria-hidden>
          🎡
        </div>
        <h1 className="font-display text-5xl font-black tracking-tight text-party-pink drop-shadow-sm">
          Prompt Roulette
        </h1>
        <p className="mt-3 max-w-xs text-lg font-semibold text-party-ink/80">
          Spin. Challenge. Cheer. The party game that keeps everyone guessing.
        </p>

        <div className="mt-10 w-full space-y-3">
          <Button full onClick={startSetup} className="text-lg py-4">
            Start Game
          </Button>
          <Button full variant="secondary" onClick={quickPlay}>
            Quick Play
          </Button>
          {canContinue ? (
            <Button full variant="success" onClick={() => void continueGame()}>
              Continue Previous Game
            </Button>
          ) : null}
        </div>

        <div className="mt-8 flex w-full gap-2">
          <Button full variant="ghost" onClick={openHowToPlay}>
            How to Play
          </Button>
          <Button full variant="ghost" onClick={openSettings}>
            Settings
          </Button>
        </div>
      </div>
    </Shell>
  )
}
