import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CATEGORY_META, type CategoryId } from '../prompts/schema'
import { Button } from './Button'

export function RouletteWheel({
  categories,
  spinning,
  result,
  onSpinEnd,
}: {
  categories: CategoryId[]
  spinning: boolean
  result: CategoryId | null
  onSpinEnd: () => void
}) {
  const reduce = useReducedMotion()
  const segs = categories.length > 0 ? categories : (Object.keys(CATEGORY_META) as CategoryId[])
  const [rotation, setRotation] = useState(0)

  useEffect(() => {
    if (!spinning || !result) return
    const index = Math.max(0, segs.indexOf(result))
    const segAngle = 360 / segs.length
    const target =
      360 * 4 + (360 - (index * segAngle + segAngle / 2))
    if (reduce) {
      setRotation(target % 360)
      const t = window.setTimeout(onSpinEnd, 100)
      return () => window.clearTimeout(t)
    }
    setRotation((r) => r + target)
    const t = window.setTimeout(onSpinEnd, 2600)
    return () => window.clearTimeout(t)
  }, [spinning, result, segs, onSpinEnd, reduce])

  return (
    <div className="relative mx-auto aspect-square w-full max-w-xs">
      <div
        className="absolute left-1/2 top-0 z-10 -translate-x-1/2 text-3xl"
        aria-hidden
      >
        ▼
      </div>
      <motion.div
        className="h-full w-full rounded-full border-8 border-white shadow-xl"
        style={{
          background: conic(segs),
        }}
        animate={{ rotate: rotation }}
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 2.5, ease: [0.12, 0.8, 0.2, 1] }
        }
        aria-label="Category roulette wheel"
      />
      <div className="pointer-events-none absolute inset-[28%] flex items-center justify-center rounded-full bg-white/95 text-center shadow-inner">
        <div>
          <div className="font-display text-sm font-bold text-party-muted">CATEGORY</div>
          <div className="font-display text-lg font-black text-party-pink">
            {result && !spinning ? CATEGORY_META[result].shortLabel : '???'}
          </div>
        </div>
      </div>
    </div>
  )
}

function conic(categories: CategoryId[]): string {
  const slice = 100 / categories.length
  const parts = categories.map((c, i) => {
    const color = CATEGORY_META[c].color
    const start = i * slice
    const end = (i + 1) * slice
    return `${color} ${start}% ${end}%`
  })
  return `conic-gradient(${parts.join(', ')})`
}

export function HoldToReveal({
  secret,
  onDone,
}: {
  secret: string
  onDone: () => void
}) {
  const [progress, setProgress] = useState(0)
  const [holding, setHolding] = useState(false)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    if (!holding || revealed) return
    const id = window.setInterval(() => {
      setProgress((p) => {
        const next = p + 4
        if (next >= 100) {
          setRevealed(true)
          setHolding(false)
          return 100
        }
        return next
      })
    }, 40)
    return () => window.clearInterval(id)
  }, [holding, revealed])

  if (revealed) {
    return (
      <div className="space-y-4 text-center">
        <p className="rounded-3xl bg-white p-6 font-display text-2xl font-bold leading-snug shadow-md">
          {secret}
        </p>
        <p className="text-sm font-bold text-party-muted">Keep this private — then start the challenge.</p>
        <Button full onClick={onDone}>
          Got it — pass the phone back
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4 text-center">
      <p className="font-display text-xl font-bold">Pass the phone to the active player</p>
      <p className="text-party-muted">Hold the button to privately reveal the prompt.</p>
      <button
        type="button"
        className="tap-target relative mx-auto flex h-40 w-40 items-center justify-center overflow-hidden rounded-full bg-party-violet text-white shadow-lg"
        aria-label="Hold to reveal prompt"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          setHolding(true)
        }}
        onPointerUp={() => {
          setHolding(false)
          setProgress(0)
        }}
        onPointerCancel={() => {
          setHolding(false)
          setProgress(0)
        }}
        onPointerLeave={() => {
          if (!revealed) {
            setHolding(false)
            setProgress(0)
          }
        }}
      >
        <span
          className="absolute inset-0 origin-bottom bg-party-pink/50"
          style={{ transform: `scaleY(${progress / 100})` }}
          aria-hidden
        />
        <span className="relative z-10 font-display text-lg font-black">
          {holding ? `${progress}%` : 'Hold'}
        </span>
      </button>
    </div>
  )
}

export function ConfirmDialog({
  open,
  title,
  body,
  confirmLabel,
  onConfirm,
  onCancel,
}: {
  open: boolean
  title: string
  body: string
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
}) {
  if (!open) return null
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center"
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-5 shadow-xl">
        <h2 id="confirm-title" className="font-display text-xl font-bold">
          {title}
        </h2>
        <p className="mt-2 text-party-muted">{body}</p>
        <div className="mt-4 flex gap-2">
          <Button variant="secondary" full onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="danger" full onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
