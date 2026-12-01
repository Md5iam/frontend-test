import type { ReactNode } from 'react'
import type { ShipmentStatus } from '../mockData'

interface BadgeProps {
  status: ShipmentStatus | 'neutral'
  children?: ReactNode
}

const STATUS_STYLES: Record<ShipmentStatus | 'neutral', string> = {
  Delivered: 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]',
  'In Transit': 'bg-[#DBEAFE] text-[#1E40AF] border-[#93C5FD]',
  Pending: 'bg-[#FFEDD5] text-[#9A3412] border-[#FDBA74]',
  Delayed: 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]',
  neutral: 'bg-[var(--color-muted)] text-[var(--color-foreground)] border-[var(--color-border)]',
}

export function Badge({ status, children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[status]}`}
    >
      {children ?? status}
    </span>
  )
}
