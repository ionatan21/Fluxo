import type { CSSProperties, ReactNode } from 'react'
import { Button } from './Button'
import './ui.css'

type EmptyStateProps = { icon?: ReactNode; title: string; description: string; actionLabel?: string; onAction?: () => void }

export function EmptyState({ icon, title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="ui-empty-state">
      {icon && <div className="ui-empty-state__icon">{icon}</div>}
      <h3>{title}</h3><p>{description}</p>
      {actionLabel && <Button leadingIcon={<span aria-hidden="true">+</span>} onClick={onAction}>{actionLabel}</Button>}
    </div>
  )
}

type SkeletonProps = { width?: CSSProperties['width']; height?: CSSProperties['height']; radius?: CSSProperties['borderRadius'] }

export function Skeleton({ width = '100%', height = '1rem', radius = 'var(--radius-md)' }: SkeletonProps) {
  return <span aria-hidden="true" className="ui-skeleton" style={{ width, height, borderRadius: radius }} />
}

