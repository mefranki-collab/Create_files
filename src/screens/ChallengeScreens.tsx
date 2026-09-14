import { useEffect, useState } from 'react'
import { Button } from '../components/Button'
import { CategoryBadge } from '../components/CategoryUI'
import { ConfirmDialog, HoldToReveal } from '../components/Roulette'
import { ScoreStrip, Shell } from '../components/Shell'
import { canSkip } from '../game/state'
import { useGameStore } from '../game/store'

export function PrivateRevealScreen() {
  const prompt = useGameStore((s) => s.currentPrompt)
  const revealPrivateDone = useGameStore((s) => s.revealPrivateDone)
  const players = useGameStore((s) => s.players)
  const activePlayerId = useGameStore((s) => s.activePlayerId)
  const player = players.find((p) => p.id === activePlayerId)

  if (!prompt) return null

  return (
    <Shell title="Private Reveal">
      <p className="mb-4 text-center font-bold text-party-muted">
        Only <span className="text-party-pink">{player?.name}</span> should look
      </p>
      <HoldToReveal secret={prompt.text} onDone={revealPrivateDone} />
    </Shell>
  )
}

export function PromptRevealScreen() {
  const prompt = useGameStore((s) => s.currentPrompt)
  const category = useGameStore((s) => s.currentCategory)
  const startChallenge = useGameStore((s) => s.startChallenge)
  const players = useGameStore((s) => s.players)
  const scores = useGameStore((s) => s.scores)
  const settings = useGameStore((s) => s.settings)
  const activePlayerId = useGameStore((s) => s.activePlayerId)
  const player = players.find((p) => p.id === activePlayerId)

  if (!prompt || !category) return null

  return (
    <Shell title="Prompt">
      <ScoreStrip players={players} scores={scores} visible={settings.mode === 'competitive'} />
      <div className="mb-3 text-center">
        <CategoryBadge category={category} large />
        <p className="mt-2 font-display text-lg font-bold">{player?.name}&apos;s challenge</p>
      </div>
      <p className="rounded-3xl bg-white p-6 text-center font-display text-2xl font-bold leading-snug shadow-md">
        {prompt.text}
      </p>
      {prompt.timerSeconds && settings.timerEnabled ? (
        <p className="mt-3 text-center text-sm font-bold text-party-muted">
          Timer: {prompt.timerSeconds}s
        </p>
      ) : null}
      <div className="mt-auto pt-6">
        <Button full className="py-4 text-lg" onClick={startChallenge}>
          Start Challenge
        </Button>
      </div>
    </Shell>
  )
}

export function ChallengeActiveScreen() {
  const prompt = useGameStore((s) => s.currentPrompt)
  const category = useGameStore((s) => s.currentCategory)
  const timerRemaining = useGameStore((s) => s.timerRemaining)
  const timerRunning = useGameStore((s) => s.timerRunning)
  const tickTimer = useGameStore((s) => s.tickTimer)
  const pauseTimer = useGameStore((s) => s.pauseTimer)
  const resumeTimer = useGameStore((s) => s.resumeTimer)
  const resolveChallenge = useGameStore((s) => s.resolveChallenge)
  const confirmSkip = useGameStore((s) => s.confirmSkip)
  const settings = useGameStore((s) => s.settings)
  const activePlayerId = useGameStore((s) => s.activePlayerId)
  const status = useGameStore((s) => s.status)
  const players = useGameStore((s) => s.players)
  const scores = useGameStore((s) => s.scores)
  const [skipOpen, setSkipOpen] = useState(false)

  useEffect(() => {
    if (!timerRunning) return
    const id = window.setInterval(() => tickTimer(), 1000)
    return () => window.clearInterval(id)
  }, [timerRunning, tickTimer])

  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === 'hidden') pauseTimer()
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [pauseTimer])

  if (!prompt || !category) return null
  const paused = status === 'PAUSED'

  return (
    <Shell title="Challenge">
      <ScoreStrip players={players} scores={scores} visible={settings.mode === 'competitive'} />
      <CategoryBadge category={category} />
      <p className="mt-4 rounded-3xl bg-white p-5 text-center font-display text-xl font-bold shadow-md">
        {prompt.privateReveal ? 'Act it out — no talking!' : prompt.text}
      </p>

      {timerRemaining !== null ? (
        <div className="mt-6 text-center">
          <div
            className={`font-display text-6xl font-black ${timerRemaining === 0 ? 'text-red-500' : 'text-party-ink'}`}
            aria-live="polite"
          >
            {timerRemaining}
          </div>
          <div className="mt-2 flex justify-center gap-2">
            {paused ? (
              <Button variant="secondary" onClick={resumeTimer}>
                Resume
              </Button>
            ) : (
              <Button variant="secondary" onClick={pauseTimer} disabled={!timerRunning && timerRemaining === 0}>
                Pause
              </Button>
            )}
          </div>
        </div>
      ) : null}

      <div className="mt-auto space-y-2 pt-6">
        <Button full variant="success" onClick={() => resolveChallenge(true)}>
          Success
        </Button>
        <Button full variant="danger" onClick={() => resolveChallenge(false)}>
          Failed
        </Button>
        <Button
          full
          variant="ghost"
          disabled={!activePlayerId || !canSkip(useGameStore.getState(), activePlayerId)}
          onClick={() => setSkipOpen(true)}
        >
          Skip prompt
        </Button>
      </div>

      <ConfirmDialog
        open={skipOpen}
        title="Skip this prompt?"
        body="Uses one of your skips and scores no points."
        confirmLabel="Skip"
        onCancel={() => setSkipOpen(false)}
        onConfirm={() => {
          setSkipOpen(false)
          void confirmSkip()
        }}
      />
    </Shell>
  )
}
