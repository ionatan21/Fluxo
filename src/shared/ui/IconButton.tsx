import type { ButtonHTMLAttributes, ReactNode } from 'react'
import './ui.css'

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string
  icon: ReactNode
  variant?: 'secondary' | 'ghost'
}

export function IconButton({ label, icon, className = '', variant = 'secondary', ...props }: IconButtonProps) {
  return <button aria-label={label} className={`ui-icon-button ui-icon-button--${variant} ${className}`.trim()}
    title={label} {...props}>{icon}</button>
}

