import type { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean
  surface?: 'white' | 'tint'
  children: ReactNode
}

export function Card({
  interactive = false,
  surface = 'white',
  className = '',
  children,
  ...props
}: CardProps) {
  const bgClass =
    surface === 'tint'
      ? 'bg-[var(--color-background)]'
      : 'bg-[var(--color-card)]'
  const interactiveClass = interactive
    ? 'cursor-pointer hover:shadow-[var(--shadow-lg)] hover:border-[var(--color-secondary)]'
    : ''

  return (
    <div
      className={`courierms-transition rounded-[12px] border border-[var(--color-border)] p-6 shadow-[var(--shadow-md)] ${bgClass} ${interactiveClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
