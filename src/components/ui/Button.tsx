import type { ReactNode } from 'react'

type ButtonProps = {
  children: ReactNode
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'destructive'
  size?: 'sm' | 'default' | 'lg'
  onClick?: () => void
  type?: 'button' | 'submit'
}

function Button({
  children,
  variant = 'default',
  size = 'default',
  onClick,
  type = 'button',
}: ButtonProps) {

  const baseStyle =
    'inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors'

  const variants = {
    default: 'bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)]',
    outline: 'border border-[var(--border)] bg-transparent text-[var(--text)] hover:bg-[var(--surface-hover)]',
    secondary: 'bg-[var(--surface-hover)] text-[var(--text)] hover:opacity-80',
    ghost: 'bg-transparent text-[var(--text-muted)] hover:bg-[var(--surface-hover)]',
    destructive: 'bg-[var(--badge-urgent)] text-[var(--urgent)] hover:opacity-80',
  }

  const sizes = {
    sm: 'h-7 px-3',
    default: 'h-9 px-4',
    lg: 'h-11 px-5',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${sizes[size]}`}
    >
      {children}
    </button>
  )
}

export default Button