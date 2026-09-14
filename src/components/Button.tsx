import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success'

const styles: Record<Variant, string> = {
  primary:
    'bg-party-pink text-white shadow-[0_4px_0_#c81e45] hover:brightness-105 active:translate-y-0.5 active:shadow-[0_2px_0_#c81e45]',
  secondary:
    'bg-white text-party-ink border-2 border-party-ink/10 shadow-[0_3px_0_rgba(31,41,55,0.12)] hover:border-party-pink/40 active:translate-y-0.5',
  ghost: 'bg-transparent text-party-ink hover:bg-black/5',
  danger:
    'bg-red-500 text-white shadow-[0_4px_0_#b91c1c] active:translate-y-0.5 active:shadow-[0_2px_0_#b91c1c]',
  success:
    'bg-party-mint text-party-ink shadow-[0_4px_0_#059669] active:translate-y-0.5 active:shadow-[0_2px_0_#059669]',
}

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  children: ReactNode
  full?: boolean
}

export function Button({
  variant = 'primary',
  className = '',
  full,
  children,
  ...rest
}: Props) {
  return (
    <button
      type="button"
      className={`tap-target inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-base font-extrabold tracking-tight transition disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${full ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
