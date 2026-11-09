import type { ReactNode } from 'react'

type BadgeProps = {
  children: ReactNode
  variant?: 'urgent' | 'normal' | 'low' | 'success' | 'warning' | 'tag'
}

function Badge({ children, variant = 'tag' }: BadgeProps) {

  const variants = {
    urgent: 'bg-[var(--badge-urgent)] text-[var(--urgent)]',
    normal: 'bg-[var(--badge-normal)] text-[var(--normal)]',
    low: 'bg-[var(--badge-low)] text-[var(--low)]',
    success: 'bg-[var(--badge-success)] text-[var(--success)]',
    warning: 'bg-[var(--badge-warning)] text-[var(--warning)]',
    tag: 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]',
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${variants[variant]}`}
    >
      {children}
    </span>
  )
}

export default Badge