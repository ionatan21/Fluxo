import type { HTMLAttributes, ReactNode } from 'react'
import { Icon } from './Icon'
import './ui.css'

type AlertProps = HTMLAttributes<HTMLDivElement> & {
  tone?: 'info' | 'success' | 'error'
  title?: string
  children: ReactNode
}

export function Alert({ tone = 'info', title, children, className = '', ...props }: AlertProps) {
  const iconName = tone === 'success' ? 'check-circle' : tone === 'error' ? 'alert-circle' : 'info'
  return (
    <div className={`ui-alert ui-alert--${tone} ${className}`.trim()} role={tone === 'error' ? 'alert' : 'status'} {...props}>
      <Icon name={iconName} size={19} />
      <div>
        {title && <strong>{title}</strong>}
        <div>{children}</div>
      </div>
    </div>
  )
}

