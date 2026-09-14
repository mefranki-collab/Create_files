import { useCallback, useState } from 'react'
import { Button } from '../components/Button'
import { ConfirmDialog, RouletteWheel } from '../components/Roulette'
import { ScoreStrip, Shell } from '../components/Shell'
import { canSkip } from '../game/state'
import { useGameStore } from '../game/store'

export function RouletteScreen() {
  const players = useGameStore((s) => s.players)
  const scores = useGameStore((s) => s.scores)
  const settings = useGameStore((s) => s.settings)
  const activePlayerId = useGameStore((s) => s.activePlayerId)
  const enabledCategories = useGameStore((s) => s.enabledCategories)
  const status = useGameStore((s) => s.status)
  const currentCategory = useGameStore((s) => s.currentCategory)
  const currentPrompt = useGameStore((s) => s.currentPrompt)
  const currentRound = useGameStore((s) => s.currentRound)
  const lastResult = useGameStore((s) => s.lastResult)
  const spin = useGameStore((s) => s.spin)
  const finishSpin = useGameStore((s) => s.finishSpin)
  const endGame = useGameStore((s) => s.endGame)

  const [endOpen, setEndOpen] = useState(false)
  const [skipOpen, setSkipOpen] = useState(false)

  const player = players.find((p) => p.id === activePlayerId)
  const spinning = status === 'SPINNING'

  const onSpinEnd = useCallback(() => {
    if (currentPrompt && currentCategory) {
      finishSpin(currentPrompt, currentCategory)
    }
  }, [currentPrompt, currentCategory, finishSpin])

  return (
    <Shell title={`Round ${currentRound}${settings.rounds === 'unlimited' ? '' : ` / ${settings.rounds}`}`}>
      <ScoreStrip
        players={players}
        scores={scores}
        visible={settings.mode === 'competitive'}
      />

      <div className="mb-4 text-center">
        <p className="text-sm font-bold uppercase tracking-wide text-party-muted">Up next</p>
        <p className="font-display text-3xl font-black text-party-ink">{player?.name ?? '—'}</p>
      </div>

      <RouletteWheel
        categories={enabledCategories}
        spinning={spinning}
        result={currentCategory}
        onSpinEnd={onSpinEnd}
      />

      {lastResult?.message && !spinning ? (
        <p role="status" className="mt-4 text-center text-sm font-bold text-party-coral">
          {lastResult.message}
        </p>
      ) : null}

      <div className="mt-auto space-y-2 pt-6">
        <Button full disabled={spinning} onClick={() => void spin()} className="py-4 text-xl">
          {spinning ? 'Spinning…' : 'SPIN'}
        </Button>
        <div className="flex gap-2">
          <Button
            full
            variant="secondary"
            disabled={spinning || !activePlayerId || !canSkip(useGameStore.getState(), activePlayerId)}
            onClick={() => setSkipOpen(true)}
          >
            Skip turn
          </Button>
          <Button full variant="ghost" disabled={spinning} onClick={() => setEndOpen(true)}>
            End Game
          </Button>
        </div>
      </div>

      <ConfirmDialog
        open={endOpen}
        title="End the game?"
        body="You'll jump to the summary with current scores."
        confirmLabel="End Game"
        onCancel={() => setEndOpen(false)}
        onConfirm={() => {
          setEndOpen(false)
          endGame()
        }}
      />
      <ConfirmDialog
        open={skipOpen}
        title="Skip this turn?"
        body={`Uses one skip (${useGameStore.getState().skipsUsed[activePlayerId ?? ''] ?? 0}/${settings.skipLimit} used).`}
        confirmLabel="Skip"
        onCancel={() => setSkipOpen(false)}
        onConfirm={() => {
          setSkipOpen(false)
          // Skip before a prompt: advance round without scoring
          void (async () => {
            const state = useGameStore.getState()
            if (!state.activePlayerId) return
            useGameStore.setState({
              skipsUsed: {
                ...state.skipsUsed,
                [state.activePlayerId]: (state.skipsUsed[state.activePlayerId] ?? 0) + 1,
              },
            })
            await state.prepareRoulette()
          })()
        }}
      />
    </Shell>
  )
}
