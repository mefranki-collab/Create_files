import type { ReactNode } from 'react'

export function Shell({
  children,
  title,
  onBack,
  footer,
}: {
  children: ReactNode
  title?: string
  onBack?: () => void
  footer?: ReactNode
}) {
  return (
    <div className="mx-auto flex min-h-full w-full max-w-md flex-col safe-pt safe-px safe-pb">
      <header className="mb-4 flex items-center gap-3">
        {onBack ? (
          <button
            type="button"
            aria-label="Go back"
            onClick={onBack}
            className="tap-target rounded-xl bg-white/80 px-3 font-bold text-party-ink shadow-sm"
          >
            ←
          </button>
        ) : (
          <div className="w-12" />
        )}
        {title ? (
          <h1 className="flex-1 text-center font-display text-xl font-bold tracking-tight">
            {title}
          </h1>
        ) : (
          <div className="flex-1" />
        )}
        <div className="w-12" />
      </header>
      <main className="flex flex-1 flex-col">{children}</main>
      {footer ? <footer className="mt-4 space-y-2">{footer}</footer> : null}
    </div>
  )
}

export function ScoreStrip({
  players,
  scores,
  visible,
}: {
  players: Array<{ id: string; name: string }>
  scores: Record<string, number>
  visible: boolean
}) {
  if (!visible) return null
  const top = [...players]
    .map((p) => ({ ...p, score: scores[p.id] ?? 0 }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)

  return (
    <div
      aria-label="Score standings"
      className="mb-3 flex gap-2 overflow-x-auto rounded-2xl bg-white/70 p-2 text-sm font-bold shadow-sm"
    >
      {top.map((p, i) => (
        <div
          key={p.id}
          className="flex shrink-0 items-center gap-1 rounded-xl bg-party-yellow/40 px-3 py-1"
        >
          <span aria-hidden>{i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}</span>
          <span>{p.name}</span>
          <span className="text-party-pink">{p.score}</span>
        </div>
      ))}
    </div>
  )
}
