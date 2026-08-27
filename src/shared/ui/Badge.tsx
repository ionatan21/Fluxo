import type { HTMLAttributes, ReactNode } from 'react'
import './ui.css'

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger'
  children: ReactNode
}

export function Badge({ children, className = '', tone = 'neutral', ...props }: BadgeProps) {
  return <span className={`ui-badge ui-badge--${tone} ${className}`.trim()} {...props}>{children}</span>
}

