import { useEffect, useState } from 'react'
import { Button } from '../components/Button'
import { Shell } from '../components/Shell'
import { useGameStore } from '../game/store'
import {
  listPackages,
  setPackageEnabled,
  setPackageCategories,
  getPackagePromptCounts,
  installPackage,
} from '../prompts/registry'
import type { CategoryId, InstalledPackage } from '../prompts/schema'
import { ALL_CATEGORIES, CATEGORY_META } from '../prompts/schema'

export function SettingsScreen() {
  const settings = useGameStore((s) => s.settings)
  const setFeedback = useGameStore((s) => s.setFeedback)
  const openPackages = useGameStore((s) => s.openPackages)
  const previousStatus = useGameStore((s) => s.previousStatus)

  return (
    <Shell
      title="Settings"
      onBack={() =>
        useGameStore.setState({ status: previousStatus ?? 'HOME', previousStatus: undefined })
      }
    >
      <div className="space-y-3">
        <label className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 font-bold shadow-sm">
          <span>Sound effects</span>
          <input
            type="checkbox"
            className="h-5 w-5 accent-party-pink"
            checked={settings.soundEnabled}
            onChange={(e) => setFeedback(e.target.checked, settings.vibrationEnabled)}
          />
        </label>
        <label className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 font-bold shadow-sm">
          <span>Vibration</span>
          <input
            type="checkbox"
            className="h-5 w-5 accent-party-pink"
            checked={settings.vibrationEnabled}
            onChange={(e) => setFeedback(settings.soundEnabled, e.target.checked)}
          />
        </label>
        <p className="rounded-2xl bg-white/70 p-3 text-sm font-semibold text-party-muted">
          Reduced motion is respected automatically via your system preference.
        </p>
        <Button full variant="secondary" onClick={openPackages}>
          Prompt Packages
        </Button>
      </div>
    </Shell>
  )
}

export function HowToPlayScreen() {
  const previousStatus = useGameStore((s) => s.previousStatus)
  return (
    <Shell
      title="How to Play"
      onBack={() =>
        useGameStore.setState({ status: previousStatus ?? 'HOME', previousStatus: undefined })
      }
    >
      <ol className="list-decimal space-y-3 pl-5 font-semibold leading-relaxed">
        <li>Add 3–10 friends and pick your vibe (Casual or Competitive).</li>
        <li>Choose categories — the roulette only spins what you enable.</li>
        <li>Tap SPIN. Land a prompt, take the challenge, cheer loudly.</li>
        <li>Some prompts need a private reveal — hold to peek, then pass the phone.</li>
        <li>Vote when prompted. Competitive mode tracks points; Casual hands out fun awards.</li>
        <li>Skips are limited. Timers pause if you background the app.</li>
      </ol>
    </Shell>
  )
}

export function PromptPackagesScreen() {
  const previousStatus = useGameStore((s) => s.previousStatus)
  const [packages, setPackages] = useState<InstalledPackage[]>([])
  const [counts, setCounts] = useState<Record<string, Record<CategoryId, number>>>({})
  const [message, setMessage] = useState('')

  const refresh = async () => {
    const pkgs = await listPackages()
    setPackages(pkgs)
    const next: Record<string, Record<CategoryId, number>> = {}
    for (const p of pkgs) {
      next[p.id] = await getPackagePromptCounts(p.id)
    }
    setCounts(next)
  }

  useEffect(() => {
    void refresh()
  }, [])

  const importTestPack = async () => {
    const { TEST_PACKAGE, TEST_PROMPTS } = await import('../data/packages/testExtra')
    await installPackage(TEST_PACKAGE, TEST_PROMPTS, { enabled: false })
    setMessage('Imported "Extra Sparks" test pack (disabled by default).')
    await refresh()
  }

  return (
    <Shell
      title="Packages"
      onBack={() =>
        useGameStore.setState({
          status: previousStatus === 'PROMPT_PACKAGES' ? 'SETTINGS' : previousStatus ?? 'SETTINGS',
          previousStatus: undefined,
        })
      }
    >
      <p className="mb-3 text-sm font-semibold text-party-muted">
        Local prompt database. Enable packs and categories the selector can use.
      </p>
      {message ? (
        <p role="status" className="mb-3 text-sm font-bold text-party-mint">
          {message}
        </p>
      ) : null}

      <div className="space-y-4">
        {packages.map((pkg) => (
          <div key={pkg.id} className="rounded-3xl bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold">{pkg.name}</h3>
                <p className="text-sm text-party-muted">
                  v{pkg.version} · {pkg.pricingTier} · {pkg.promptCount ?? 0} prompts
                </p>
                <p className="mt-1 text-sm">{pkg.description}</p>
              </div>
              <label className="flex flex-col items-center text-xs font-bold">
                On
                <input
                  type="checkbox"
                  className="mt-1 h-5 w-5 accent-party-pink"
                  checked={pkg.enabled}
                  onChange={async (e) => {
                    await setPackageEnabled(pkg.id, e.target.checked)
                    await refresh()
                  }}
                />
              </label>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {ALL_CATEGORIES.map((c) => {
                const on = pkg.enabledCategories.includes(c)
                const n = counts[pkg.id]?.[c] ?? 0
                if (n === 0 && !pkg.categories.includes(c)) return null
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={on}
                    className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                      on ? 'text-white' : 'bg-gray-100 text-party-muted'
                    }`}
                    style={on ? { backgroundColor: CATEGORY_META[c].color } : undefined}
                    onClick={async () => {
                      const next = on
                        ? pkg.enabledCategories.filter((x) => x !== c)
                        : [...pkg.enabledCategories, c]
                      if (next.length === 0) return
                      await setPackageCategories(pkg.id, next)
                      await refresh()
                    }}
                  >
                    {CATEGORY_META[c].icon} {n}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <Button full variant="secondary" onClick={() => void importTestPack()}>
          Import local test package
        </Button>
      </div>
    </Shell>
  )
}
