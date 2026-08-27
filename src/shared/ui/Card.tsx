import type { HTMLAttributes, ReactNode } from 'react'
import './ui.css'

type CardProps = HTMLAttributes<HTMLDivElement> & {
  padding?: 'none' | 'sm' | 'md' | 'lg'
  elevated?: boolean
  children: ReactNode
}

export function Card({ children, className = '', padding = 'md', elevated = false, ...props }: CardProps) {
  return <div className={`ui-card ui-card--${padding} ${elevated ? 'ui-card--elevated' : ''} ${className}`.trim()} {...props}>{children}</div>
}

