import { Link } from 'react-router-dom'
import { Badge, Card, Icon, Progress } from '../../../shared/ui'
import { LinkButton } from '../../../shared/navigation/LinkButton'
import { PublicHeader } from '../../../shared/layout/PublicHeader'
import { useAuth } from '../../auth/useAuth'
import './landing.css'

const benefits = [
  { title: 'Registra sin fricción', description: 'Añade un gasto cotidiano en pocos segundos, desde cualquier dispositivo.', icon: 'plus' as const },
  { title: 'Entiende tu mes', description: 'Convierte cada movimiento en una vista clara de lo gastado y disponible.', icon: 'wallet' as const },
  { title: 'Decide con confianza', description: 'Identifica categorías, hábitos y oportunidades antes de que termine el mes.', icon: 'sparkles' as const },
]

export function LandingPage() {
  const { user, profile } = useAuth()
  const primaryPath = user ? (profile?.onboardingComplete ? '/dashboard' : '/onboarding') : '/register'
  const primaryLabel = user ? 'Ir a mi cuenta' : 'Empezar gratis'

  return (
    <div className="landing-page">
      <PublicHeader />
      <main>
        <section className="landing-hero">
          <div className="landing-hero__content">
            <Badge tone="primary"><Icon name="sparkles" size={14} /> Finanzas personales sin complicaciones</Badge>
            <h1>Entiende tu dinero.<br /><span>Disfruta más tu mes.</span></h1>
            <p>Fluxo reúne tus gastos, presupuesto y tendencias en una experiencia sencilla para que siempre sepas cómo vas.</p>
            <div className="landing-hero__actions">
              <LinkButton size="lg" to={primaryPath} trailingIcon={<Icon name="arrow-right" size={19} />}>{primaryLabel}</LinkButton>
              {!user && <Link className="landing-hero__login" to="/login">Ya tengo una cuenta</Link>}
            </div>
            <div className="landing-hero__trust">
              <span><Icon name="check-circle" size={17} /> Configuración en minutos</span>
              <span><Icon name="check-circle" size={17} /> Tus datos sincronizados</span>
            </div>
          </div>

          <div className="landing-hero__visual" aria-label="Vista previa del resumen financiero">
            <div className="preview-glow" />
            <Card className="finance-preview" elevated padding="lg">
              <div className="finance-preview__top">
                <div><span>Resumen mensual</span><strong>Agosto 2026</strong></div>
                <Badge tone="success">Dentro del plan</Badge>
              </div>
              <div className="finance-preview__amount"><span>Gastado este mes</span><strong>₡425,350</strong></div>
              <Progress value={65} />
              <div className="finance-preview__budget"><span>65% utilizado</span><strong>₡224,650 disponible</strong></div>
              <div className="finance-preview__categories">
                <div><span><i className="category-dot category-dot--one" />Alimentación</span><strong>₡120,000</strong></div>
                <div><span><i className="category-dot category-dot--two" />Vivienda</span><strong>₡100,000</strong></div>
                <div><span><i className="category-dot category-dot--three" />Transporte</span><strong>₡65,000</strong></div>
              </div>
              <div className="finance-preview__insight"><Icon name="sparkles" size={18} /><span>Este mes llevas un 8% menos de gasto diario.</span></div>
            </Card>
          </div>
        </section>

        <section className="landing-section" id="beneficios">
          <div className="landing-section__heading">
            <p>Todo lo esencial</p>
            <h2>Menos tiempo organizando.<br />Más claridad para decidir.</h2>
          </div>
          <div className="benefit-grid">
            {benefits.map((benefit) => (
              <Card className="benefit-card" key={benefit.title} padding="lg">
                <span className="benefit-card__icon"><Icon name={benefit.icon} size={22} /></span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="landing-how" id="como-funciona">
          <div>
            <p className="landing-how__eyebrow">Un flujo que se siente natural</p>
            <h2>Registra. Entiende. Continúa.</h2>
            <p>Fluxo está diseñado para acompañarte sin convertir tus finanzas en otra tarea complicada.</p>
          </div>
          <ol>
            <li><span>1</span><div><strong>Define tu punto de partida</strong><p>Cuéntanos tu objetivo y presupuesto mensual.</p></div></li>
            <li><span>2</span><div><strong>Registra tus movimientos</strong><p>Añade cada gasto con la mínima información.</p></div></li>
            <li><span>3</span><div><strong>Observa lo importante</strong><p>Recibe una lectura clara de cómo avanza tu mes.</p></div></li>
          </ol>
        </section>

        <section className="landing-cta">
          <div><Badge tone="primary">Empieza hoy</Badge><h2>Tu próximo mes puede sentirse mucho más claro.</h2><p>Crea tu cuenta y configura Fluxo en pocos minutos.</p></div>
          <LinkButton size="lg" to={primaryPath} trailingIcon={<Icon name="arrow-right" size={19} />}>{primaryLabel}</LinkButton>
        </section>
      </main>
      <footer className="landing-footer"><span>© 2026 Fluxo</span><span>Hecho para decisiones financieras más tranquilas.</span></footer>
    </div>
  )
}

