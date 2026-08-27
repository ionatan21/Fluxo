import type { MouseEvent } from 'react'
import { Icon } from '../ui'
import type { Theme } from './useTheme'
import './theme.css'

type ThemeToggleProps = {
  theme: Theme
  onToggle: (event: MouseEvent<HTMLButtonElement>) => void
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const nextThemeLabel = theme === 'light' ? 'oscuro' : 'claro'

  return (
    <button
      aria-label={`Cambiar a modo ${nextThemeLabel}`}
      className="theme-toggle"
      onClick={onToggle}
      title={`Cambiar a modo ${nextThemeLabel}`}
      type="button"
    >
      <span className="theme-toggle__icon" aria-hidden="true">
        <Icon name={theme === 'light' ? 'moon' : 'sun'} size={18} />
      </span>
      <span className="theme-toggle__label">{theme === 'light' ? 'Modo oscuro' : 'Modo claro'}</span>
    </button>
  )
}

