import { Button } from '../components/Button'
import { CategoryCard } from '../components/CategoryUI'
import { Shell } from '../components/Shell'
import { ALL_CATEGORIES, CATEGORY_META, type CategoryId } from '../prompts/schema'
import { useGameStore } from '../game/store'

export function CategorySelectionScreen() {
  const enabled = useGameStore((s) => s.enabledCategories)
  const setCategories = useGameStore((s) => s.setCategories)
  const beginGame = useGameStore((s) => s.beginGame)

  const toggle = (id: CategoryId) => {
    if (enabled.includes(id)) {
      if (enabled.length === 1) return
      setCategories(enabled.filter((c) => c !== id))
    } else {
      setCategories([...enabled, id])
    }
  }

  const totalWeight = enabled.reduce((sum, c) => sum + CATEGORY_META[c].weight, 0)

  return (
    <Shell
      title="Categories"
      onBack={() => useGameStore.setState({ status: 'PLAYER_ENTRY' })}
    >
      <p className="mb-3 text-sm font-semibold text-party-muted">
        Pick at least one. Rough spin odds update as you toggle.
      </p>

      <div className="mb-3 flex gap-2">
        <Button
          variant="secondary"
          onClick={() => setCategories([...ALL_CATEGORIES])}
        >
          Select All
        </Button>
      </div>

      <div className="space-y-2">
        {ALL_CATEGORIES.map((id) => (
          <CategoryCard
            key={id}
            category={id}
            selected={enabled.includes(id)}
            onToggle={() => toggle(id)}
          />
        ))}
      </div>

      <div className="mt-4 rounded-2xl bg-white/80 p-3 text-sm font-semibold text-party-muted">
        {enabled.map((c) => {
          const pct = Math.round((CATEGORY_META[c].weight / totalWeight) * 100)
          return (
            <div key={c} className="flex justify-between">
              <span>
                {CATEGORY_META[c].icon} {CATEGORY_META[c].shortLabel}
              </span>
              <span>~{pct}%</span>
            </div>
          )
        })}
      </div>

      <div className="mt-auto pt-6">
        <Button full disabled={enabled.length === 0} onClick={() => void beginGame()}>
          Let&apos;s Spin
        </Button>
      </div>
    </Shell>
  )
}
