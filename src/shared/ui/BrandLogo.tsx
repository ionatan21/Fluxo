import type { HTMLAttributes } from 'react'
import './brand-logo.css'

type BrandLogoProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  variant?: 'auto' | 'black' | 'white'
  size?: 'sm' | 'md' | 'lg'
}

export function BrandLogo({ variant = 'auto', size = 'sm', className = '', ...props }: BrandLogoProps) {
  return (
    <span
      aria-label="Fluxo"
      className={`ui-brand-logo ui-brand-logo--${variant} ui-brand-logo--${size} ${className}`.trim()}
      role="img"
      {...props}
    >
      <img className="ui-brand-logo__image ui-brand-logo__image--black" src="/FLUXO_LOGO_BLACK.webp" alt="" />
      <img className="ui-brand-logo__image ui-brand-logo__image--white" src="/FLUXO_LOGO_WHITE.webp" alt="" />
    </span>
  )
}

