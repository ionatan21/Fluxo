import type { ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import '../ui/ui.css'

type LinkButtonProps = LinkProps & {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
}

export function LinkButton({ children, className = '', variant = 'primary', size = 'md', fullWidth = false,
  leadingIcon, trailingIcon, ...props }: LinkButtonProps) {
  const classes = ['ui-button', `ui-button--${variant}`, `ui-button--${size}`,
    fullWidth ? 'ui-button--full' : '', className].filter(Boolean).join(' ')
  return <Link className={classes} {...props}>{leadingIcon}<span>{children}</span>{trailingIcon}</Link>
}
