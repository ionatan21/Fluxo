import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Alert, Badge, BrandLogo, Button, Card, Icon, Input, Progress } from '../../../shared/ui'
import { ThemeToggle } from '../../../shared/theme/ThemeToggle'
import { useTheme } from '../../../shared/theme/useTheme'
import { useAuth } from '../../auth/useAuth'
import { getFirebaseErrorMessage } from '../../auth/firebase-errors'
import type { FinancialGoal } from '../../auth/auth-context'
import './onboarding.css'

const goals: Array<{ id: FinancialGoal; title: string; description: string }> = [
  { id: 'control', title: 'Controlar mis gastos', description: 'Quiero saber con claridad dónde se va mi dinero.' },
  { id: 'save', title: 'Ahorrar con intención', description: 'Quiero proteger una parte de mis ingresos cada mes.' },
  { id: 'both', title: 'Ambas cosas', description: 'Quiero equilibrar mis gastos y avanzar hacia mis metas.' },
]

export function OnboardingPage() {
  const { user, profile, profileError, completeOnboarding } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [name, setName] = useState(profile?.displayName || user?.displayName || '')
  const [goal, setGoal] = useState<FinancialGoal>(profile?.goal ?? 'both')
  const [budget, setBudget] = useState(profile?.monthlyBudget ? String(profile.monthlyBudget) : '')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const budgetValue = Number(budget.replace(/[^0-9]/g, ''))
  const budgetFormatted = new Intl.NumberFormat('es-CR', { style: 'currency', currency: 'CRC', maximumFractionDigits: 0 }).format(budgetValue || 0)

  const next = (event: FormEvent) => {
    event.preventDefault()
    setError('')
    if (step === 1 && !name.trim()) {
      setError('Cuéntanos cómo quieres que te llamemos.')
      return
    }
    if (step === 2 && budgetValue <= 0) {
      setError('Ingresa un presupuesto mensual mayor que cero.')
      return
    }
    setStep((current) => Math.min(current + 1, 3))
  }

  const finish = async () => {
    setError('')
    setLoading(true)
    try {
      await completeOnboarding({ displayName: name.trim(), goal, monthlyBudget: budgetValue })
      navigate('/dashboard', { replace: true })
    } catch (onboardingError) {
      setError(getFirebaseErrorMessage(onboardingError))
      setLoading(false)
    }
  }

  return (
    <div className="onboarding-page">
      <header className="onboarding-header">
        <BrandLogo size="sm" />
        <div className="onboarding-header__actions"><span>Paso {step} de 3</span><ThemeToggle onToggle={toggleTheme} theme={theme} /></div>
      </header>
      <main className="onboarding-main">
        <section className="onboarding-content">
          <div className="onboarding-progress" aria-label={`Paso ${step} de 3`}><Progress value={(step / 3) * 100} /></div>
          {profileError && <Alert tone="error"><strong>No pudimos leer tu perfil</strong>{profileError}</Alert>}

          {step === 1 && (
            <form className="onboarding-step" onSubmit={next}>
              <div className="onboarding-step__heading"><Badge tone="primary">Empecemos</Badge><h1>Personalicemos tu experiencia</h1><p>Solo necesitamos un par de datos para preparar un resumen que tenga sentido para ti.</p></div>
              {error && <Alert tone="error">{error}</Alert>}
              <Input autoFocus autoComplete="name" label="¿Cómo quieres que te llamemos?" onChange={(event) => setName(event.target.value)} placeholder="Tu nombre" value={name} />
              <fieldset className="goal-picker"><legend>¿Cuál es tu objetivo principal?</legend>
                {goals.map((item) => <label className={`goal-option ${goal === item.id ? 'goal-option--selected' : ''}`} key={item.id}>
                  <input checked={goal === item.id} name="goal" onChange={() => setGoal(item.id)} type="radio" value={item.id} />
                  <span className="goal-option__check"><Icon name={goal === item.id ? 'check' : 'sparkles'} size={17} /></span>
                  <span><strong>{item.title}</strong><small>{item.description}</small></span>
                </label>)}
              </fieldset>
              <Button fullWidth trailingIcon={<Icon name="arrow-right" size={18} />} type="submit">Continuar</Button>
            </form>
          )}

          {step === 2 && (
            <form className="onboarding-step" onSubmit={next}>
              <div className="onboarding-step__heading"><Badge tone="primary">Tu punto de partida</Badge><h1>Define un presupuesto mensual</h1><p>No tiene que ser perfecto. Podrás ajustarlo en cualquier momento desde Presupuesto.</p></div>
              {error && <Alert tone="error">{error}</Alert>}
              <Input autoFocus hint="Incluye todos los gastos que deseas controlar durante el mes" inputMode="numeric"
                label="Presupuesto total" onChange={(event) => setBudget(event.target.value.replace(/[^0-9]/g, ''))}
                placeholder="650000" prefix="₡" value={budget} />
              <Card className="budget-example" padding="md"><span>Vista previa</span><strong>{budgetFormatted}</strong><small>presupuesto mensual</small></Card>
              <div className="onboarding-step__actions"><Button onClick={() => setStep(1)} type="button" variant="secondary">Atrás</Button><Button trailingIcon={<Icon name="arrow-right" size={18} />} type="submit">Revisar configuración</Button></div>
            </form>
          )}

          {step === 3 && (
            <div className="onboarding-step">
              <div className="onboarding-step__heading"><Badge tone="success"><Icon name="check-circle" size={14} /> Todo listo</Badge><h1>Este es tu punto de partida</h1><p>Fluxo usará esta información para mostrarte una lectura útil desde el primer gasto.</p></div>
              {error && <Alert tone="error">{error}</Alert>}
              <Card className="onboarding-summary" padding="lg">
                <div><span>Nombre</span><strong>{name}</strong></div>
                <div><span>Objetivo</span><strong>{goals.find((item) => item.id === goal)?.title}</strong></div>
                <div><span>Presupuesto mensual</span><strong>{budgetFormatted}</strong></div>
                <div><span>Moneda</span><strong>Colón costarricense (CRC)</strong></div>
              </Card>
              <Alert tone="info">Podrás modificar estos datos cuando quieras desde Configuración y Presupuesto.</Alert>
              <div className="onboarding-step__actions"><Button onClick={() => setStep(2)} type="button" variant="secondary">Atrás</Button><Button loading={loading} onClick={finish} trailingIcon={<Icon name="arrow-right" size={18} />}>Entrar a Fluxo</Button></div>
            </div>
          )}
        </section>
        <aside className="onboarding-aside">
          <div className="onboarding-aside__quote"><Icon name="sparkles" size={24} /><p>“Una buena decisión financiera comienza entendiendo el presente.”</p><span>Fluxo convierte movimientos cotidianos en una imagen clara de tu mes.</span></div>
        </aside>
      </main>
    </div>
  )
}
