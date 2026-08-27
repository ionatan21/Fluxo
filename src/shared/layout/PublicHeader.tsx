import { Link } from 'react-router-dom'
import { useTheme } from '../theme/useTheme'
import { ThemeToggle } from '../theme/ThemeToggle'
import { BrandLogo } from '../ui'
import { LinkButton } from '../navigation/LinkButton'
import { useAuth } from '../../features/auth/useAuth'
import './layout.css'

export function PublicHeader() {
  const { theme, toggleTheme } = useTheme()
  const { user, profile } = useAuth()
  return (
    <header className="public-header">
      <div className="public-header__inner">
        <Link aria-label="Ir al inicio" className="public-header__brand" to="/"><BrandLogo size="sm" /></Link>
        <nav aria-label="Navegación principal" className="public-header__nav">
          <a href="#beneficios">Beneficios</a>
          <a href="#como-funciona">Cómo funciona</a>
        </nav>
        <div className="public-header__actions">
          <ThemeToggle onToggle={toggleTheme} theme={theme} />
          {user ? (
            <LinkButton size="sm" to={profile?.onboardingComplete ? '/dashboard' : '/onboarding'}>Ir a mi cuenta</LinkButton>
          ) : (
            <>
              <Link className="public-header__login" to="/login">Iniciar sesión</Link>
              <LinkButton size="sm" to="/register">Crear cuenta</LinkButton>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

