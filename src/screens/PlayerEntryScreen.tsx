import { useState, type FormEvent, type KeyboardEvent } from 'react'
import { Button } from '../components/Button'
import { Shell } from '../components/Shell'
import { useGameStore } from '../game/store'

export function PlayerEntryScreen() {
  const players = useGameStore((s) => s.players)
  const addPlayer = useGameStore((s) => s.addPlayer)
  const removePlayer = useGameStore((s) => s.removePlayer)
  const shufflePlayers = useGameStore((s) => s.shufflePlayers)
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const submit = (e?: FormEvent) => {
    e?.preventDefault()
    const ok = addPlayer(name)
    if (!ok) {
      setError(
        players.length >= 10
          ? 'Max 10 players.'
          : !name.trim()
            ? 'Enter a name.'
            : 'That name is already in the game.',
      )
      return
    }
    setName('')
    setError('')
  }

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      submit()
    }
  }

  const canContinue = players.length >= 3 && players.length <= 10

  return (
    <Shell
      title="Players"
      onBack={() => useGameStore.setState({ status: 'SETUP' })}
    >
      <p className="mb-4 text-sm font-semibold text-party-muted">
        Add 3–10 players. Press Return to add the next name quickly.
      </p>

      <form onSubmit={submit} className="mb-4 flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={onKey}
          placeholder="Player name"
          aria-label="Player name"
          maxLength={24}
          className="tap-target flex-1 rounded-2xl border-2 border-black/5 bg-white px-4 font-bold outline-none focus:border-party-pink"
        />
        <Button type="submit" aria-label="Add player">
          Add
        </Button>
      </form>
      {error ? (
        <p role="alert" className="mb-3 text-sm font-bold text-red-600">
          {error}
        </p>
      ) : null}

      <ul className="space-y-2">
        {players.map((p, i) => (
          <li
            key={p.id}
            className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm"
          >
            <span className="font-extrabold">
              <span className="mr-2 text-party-muted">{i + 1}.</span>
              {p.name}
            </span>
            <button
              type="button"
              aria-label={`Remove ${p.name}`}
              className="tap-target rounded-xl px-3 font-bold text-red-500"
              onClick={() => removePlayer(p.id)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-4">
        <Button variant="secondary" full onClick={shufflePlayers} disabled={players.length < 2}>
          Shuffle order
        </Button>
      </div>

      <div className="mt-auto pt-6">
        {!canContinue ? (
          <p className="mb-2 text-center text-sm font-bold text-party-coral">
            Need at least 3 players to continue.
          </p>
        ) : null}
        <Button
          full
          disabled={!canContinue}
          onClick={() => useGameStore.setState({ status: 'CATEGORY_SELECTION' })}
        >
          Continue
        </Button>
      </div>
    </Shell>
  )
}
