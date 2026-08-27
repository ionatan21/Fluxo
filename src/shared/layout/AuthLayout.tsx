import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { BrandLogo, Icon } from '../ui'
import { ThemeToggle } from '../theme/ThemeToggle'
import { useTheme } from '../theme/useTheme'
import './layout.css'

type AuthLayoutProps = {
  title: string
  description: string
  children: ReactNode
  footer: ReactNode
}

export function AuthLayout({ title, description, children, footer }: AuthLayoutProps) {
  const { theme, toggleTheme } = useTheme()
  return (
    <div className="auth-layout">
      <header className="auth-layout__topbar">
        <Link aria-label="Volver al inicio" to="/"><BrandLogo size="sm" /></Link>
        <ThemeToggle onToggle={toggleTheme} theme={theme} />
      </header>
      <aside className="auth-layout__story" aria-label="Beneficios de Fluxo">
        <div className="auth-layout__story-content">
          <span className="auth-layout__story-icon"><Icon name="sparkles" size={26} /></span>
          <p className="auth-layout__eyebrow">Tu dinero, más claro</p>
          <h2>Decisiones más tranquilas empiezan con información sencilla.</h2>
          <ul>
            <li><Icon name="check-circle" size={19} /> Registra gastos en segundos</li>
            <li><Icon name="check-circle" size={19} /> Entiende cómo avanza tu mes</li>
            <li><Icon name="check-circle" size={19} /> Mantén tus datos sincronizados</li>
          </ul>
        </div>
      </aside>
      <main className="auth-layout__main">
        <section className="auth-card">
          <div className="auth-card__heading">
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
          {children}
          <div className="auth-card__footer">{footer}</div>
        </section>
      </main>
    </div>
  )
}

