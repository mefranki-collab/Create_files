import { Button } from '../components/Button'
import { ScoreStrip, Shell } from '../components/Shell'
import { useGameStore } from '../game/store'
import { casualAwards, standings } from '../game/scoring'
import { CATEGORY_META } from '../prompts/schema'
import { clearSession } from '../persistence/session'

export function VotingScreen() {
  const players = useGameStore((s) => s.players)
  const activePlayerId = useGameStore((s) => s.activePlayerId)
  const submitHostVote = useGameStore((s) => s.submitHostVote)
  const prompt = useGameStore((s) => s.currentPrompt)
  const scores = useGameStore((s) => s.scores)
  const settings = useGameStore((s) => s.settings)

  return (
    <Shell title="Group Vote">
      <ScoreStrip players={players} scores={scores} visible={settings.mode === 'competitive'} />
      <p className="mb-2 text-center text-sm font-bold text-party-muted">Host picks the winner</p>
      <p className="mb-4 rounded-2xl bg-white p-4 text-center font-semibold shadow-sm">
        {prompt?.text}
      </p>
      <div className="space-y-2">
        {players.map((p) => (
          <Button
            key={p.id}
            full
            variant={p.id === activePlayerId ? 'primary' : 'secondary'}
            onClick={() => submitHostVote(p.id)}
          >
            {p.name}
            {p.id === activePlayerId ? ' (active)' : ''}
          </Button>
        ))}
      </div>
    </Shell>
  )
}

export function RoundResultScreen() {
  const lastResult = useGameStore((s) => s.lastResult)
  const players = useGameStore((s) => s.players)
  const scores = useGameStore((s) => s.scores)
  const settings = useGameStore((s) => s.settings)
  const currentCategory = useGameStore((s) => s.currentCategory)
  const activePlayerId = useGameStore((s) => s.activePlayerId)
  const voteWinnerId = useGameStore((s) => s.voteWinnerId)
  const nextRound = useGameStore((s) => s.nextRound)
  const endGame = useGameStore((s) => s.endGame)
  const currentRound = useGameStore((s) => s.currentRound)

  const winnerId = voteWinnerId ?? activePlayerId
  const winner = players.find((p) => p.id === winnerId)

  return (
    <Shell title="Round Result">
      <ScoreStrip players={players} scores={scores} visible={settings.mode === 'competitive'} />
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <div className="text-5xl" aria-hidden>
          {lastResult?.skipped ? '⏭️' : lastResult?.success ? '🎉' : '😅'}
        </div>
        <h2 className="mt-3 font-display text-3xl font-black">
          {lastResult?.message ?? 'Round complete'}
        </h2>
        {winner ? (
          <p className="mt-2 text-lg font-bold text-party-muted">{winner.name}</p>
        ) : null}
        {currentCategory ? (
          <p className="mt-1 text-sm font-semibold text-party-muted">
            {CATEGORY_META[currentCategory].icon} {CATEGORY_META[currentCategory].label}
          </p>
        ) : null}
        {settings.mode === 'competitive' ? (
          <p className="mt-4 font-display text-4xl font-black text-party-pink">
            +{lastResult?.points ?? 0}
          </p>
        ) : null}
      </div>
      <div className="space-y-2">
        <Button full onClick={() => void nextRound()}>
          Next Round
        </Button>
        {settings.rounds !== 'unlimited' && currentRound >= settings.rounds ? null : (
          <Button full variant="ghost" onClick={endGame}>
            End Game Early
          </Button>
        )}
      </div>
    </Shell>
  )
}

export function GameSummaryScreen() {
  const players = useGameStore((s) => s.players)
  const scores = useGameStore((s) => s.scores)
  const settings = useGameStore((s) => s.settings)
  const skipsUsed = useGameStore((s) => s.skipsUsed)
  const rounds = useGameStore((s) => s.rounds)
  const playAgain = useGameStore((s) => s.playAgain)
  const newPlayers = useGameStore((s) => s.newPlayers)
  const goHome = useGameStore((s) => s.goHome)

  const ranked = standings(scores)
  const awards = casualAwards(scores, players, skipsUsed)

  return (
    <Shell title="Game Over">
      <div className="mb-4 text-center">
        <div className="text-5xl" aria-hidden>
          🏆
        </div>
        <p className="mt-2 font-display text-2xl font-black">
          {rounds.length} rounds of chaos complete
        </p>
      </div>

      {settings.mode === 'competitive' ? (
        <ol className="space-y-2">
          {ranked.map((row, i) => {
            const p = players.find((x) => x.id === row.playerId)
            return (
              <li
                key={row.playerId}
                className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 font-extrabold shadow-sm"
              >
                <span>
                  {i + 1}. {p?.name}
                </span>
                <span className="text-party-pink">{row.score} pts</span>
              </li>
            )
          })}
        </ol>
      ) : (
        <ul className="space-y-2">
          {awards.map((a) => (
            <li
              key={a.title}
              className="rounded-2xl bg-party-yellow/40 px-4 py-3 font-extrabold"
            >
              {a.title}: {a.playerName}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto space-y-2 pt-6">
        <Button full onClick={() => void playAgain()}>
          Play Again
        </Button>
        <Button full variant="secondary" onClick={newPlayers}>
          New Players
        </Button>
        <Button
          full
          variant="ghost"
          onClick={() => {
            void clearSession()
            goHome()
          }}
        >
          Home
        </Button>
      </div>
    </Shell>
  )
}
