import type { ButtonHTMLAttributes, ReactNode } from 'react'
import './ui.css'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
  loading?: boolean
}

export function Button({ children, className = '', variant = 'primary', size = 'md', fullWidth = false,
  leadingIcon, trailingIcon, loading = false, disabled, ...props }: ButtonProps) {
  const classes = ['ui-button', `ui-button--${variant}`, `ui-button--${size}`,
    fullWidth ? 'ui-button--full' : '', className].filter(Boolean).join(' ')
  return (
    <button className={classes} disabled={disabled || loading} {...props}>
      {loading ? <span className="ui-spinner" aria-hidden="true" /> : leadingIcon}
      <span>{children}</span>{trailingIcon}
    </button>
  )
}

