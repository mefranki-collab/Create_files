import { CATEGORY_META, type CategoryId } from '../prompts/schema'

export function CategoryBadge({
  category,
  large,
}: {
  category: CategoryId
  large?: boolean
}) {
  const meta = CATEGORY_META[category]
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full font-extrabold ${large ? 'px-4 py-2 text-base' : 'px-3 py-1 text-sm'}`}
      style={{ backgroundColor: meta.bg, color: meta.color }}
    >
      <span aria-hidden>{meta.icon}</span>
      <span>{meta.label}</span>
    </div>
  )
}

export function CategoryCard({
  category,
  selected,
  onToggle,
}: {
  category: CategoryId
  selected: boolean
  onToggle: () => void
}) {
  const meta = CATEGORY_META[category]
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={`tap-target flex w-full items-start gap-3 rounded-2xl border-2 p-4 text-left transition ${
        selected ? 'border-transparent shadow-md' : 'border-black/5 bg-white/70 opacity-70'
      }`}
      style={selected ? { backgroundColor: meta.bg, borderColor: meta.color } : undefined}
    >
      <span className="text-2xl" aria-hidden>
        {meta.icon}
      </span>
      <span>
        <span className="block font-display text-lg font-bold" style={{ color: meta.color }}>
          {meta.label}
        </span>
        <span className="block text-sm text-party-muted">{meta.description}</span>
      </span>
    </button>
  )
}
