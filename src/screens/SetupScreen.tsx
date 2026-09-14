import type { ReactNode } from 'react'
import { Button } from '../components/Button'
import { Shell } from '../components/Shell'
import { useGameStore } from '../game/store'
import type { GameMode, Intensity } from '../prompts/schema'
import type { RoundCount } from '../game/state'

export function SetupScreen() {
  const settings = useGameStore((s) => s.settings)
  const setSettings = useGameStore((s) => s.setSettings)
  const goHome = useGameStore((s) => s.goHome)

  return (
    <Shell title="Game Setup" onBack={goHome}>
      <section className="space-y-5">
        <Field label="Mode">
          <Segmented
            options={[
              { id: 'casual', label: 'Casual' },
              { id: 'competitive', label: 'Competitive' },
            ]}
            value={settings.mode}
            onChange={(mode) => setSettings({ mode: mode as GameMode })}
          />
          <p className="mt-1 text-sm text-party-muted">
            {settings.mode === 'casual'
              ? 'Fun awards, no pressure on the scoreboard.'
              : 'Points for wins, debates, guesses, and wild cards.'}
          </p>
        </Field>

        <Field label="Rounds">
          <Segmented
            options={[
              { id: '5', label: '5' },
              { id: '10', label: '10' },
              { id: '15', label: '15' },
              { id: '20', label: '20' },
              { id: 'unlimited', label: '∞' },
            ]}
            value={String(settings.rounds)}
            onChange={(v) =>
              setSettings({
                rounds: (v === 'unlimited' ? 'unlimited' : Number(v)) as RoundCount,
              })
            }
          />
        </Field>

        <Field label="Intensity">
          <Segmented
            options={[
              { id: 'any', label: 'Any' },
              { id: 'chill', label: 'Chill' },
              { id: 'social', label: 'Social' },
              { id: 'silly', label: 'Silly' },
              { id: 'bold', label: 'Bold' },
            ]}
            value={settings.intensity}
            onChange={(v) => setSettings({ intensity: v as Intensity | 'any' })}
          />
        </Field>

        <Toggle
          label="Challenge timers"
          checked={settings.timerEnabled}
          onChange={(timerEnabled) => setSettings({ timerEnabled })}
        />
        <Toggle
          label="Voting rounds"
          checked={settings.votingEnabled}
          onChange={(votingEnabled) => setSettings({ votingEnabled })}
        />

        <Field label={`Skip limit per player: ${settings.skipLimit}`}>
          <input
            aria-label="Skip limit"
            type="range"
            min={0}
            max={5}
            value={settings.skipLimit}
            onChange={(e) => setSettings({ skipLimit: Number(e.target.value) })}
            className="w-full accent-party-pink"
          />
        </Field>
      </section>

      <div className="mt-auto pt-6">
        <Button
          full
          onClick={() => useGameStore.setState({ status: 'PLAYER_ENTRY' })}
        >
          Continue
        </Button>
      </div>
    </Shell>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <div className="mb-2 font-display text-sm font-bold uppercase tracking-wide text-party-muted">
        {label}
      </div>
      {children}
    </div>
  )
}

function Segmented({
  options,
  value,
  onChange,
}: {
  options: Array<{ id: string; label: string }>
  value: string
  onChange: (id: string) => void
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className={`tap-target rounded-xl px-3 py-2 text-sm font-extrabold ${
            value === o.id
              ? 'bg-party-pink text-white'
              : 'bg-white text-party-ink shadow-sm'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <label className="flex items-center justify-between rounded-2xl bg-white/80 px-4 py-3 font-bold shadow-sm">
      <span>{label}</span>
      <input
        type="checkbox"
        className="h-5 w-5 accent-party-pink"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
    </label>
  )
}
