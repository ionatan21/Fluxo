import { useMemo, useState } from 'react'
import { Alert, Badge, BrandLogo, Button, Card, EmptyState, Icon, IconButton, Progress, Skeleton } from '../../../shared/ui'
import { ChartCard, DonutChart, TrendChart } from '../../../shared/ui/Charts'
import { formatCRC } from '../../../shared/ui/chartUtils'
import { ThemeToggle } from '../../../shared/theme/ThemeToggle'
import { useTheme } from '../../../shared/theme/useTheme'
import { useAuth } from '../../auth/useAuth'
import { QuickExpenseDialog } from '../components/QuickExpenseDialog'
import { expenseCategories, useDashboardExpenses } from '../dashboard-data'
import './dashboard.css'

const monthLabel = new Intl.DateTimeFormat('es-CR', { month: 'long', year: 'numeric' })
  .format(new Date()).replace(/^./, (character) => character.toUpperCase())

export function DashboardPage() {
  const { user, profile, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const { expenses, loading, error } = useDashboardExpenses(user?.uid)
  const [quickExpenseOpen, setQuickExpenseOpen] = useState(false)
  const budget = profile?.monthlyBudget ?? 0

  const summary = useMemo(() => {
    const spent = expenses.reduce((total, expense) => total + expense.amount, 0)
    const byCategory = expenseCategories.map((category) => ({
      name: category.label,
      color: category.color,
      value: expenses.filter((expense) => expense.categoryId === category.id).reduce((total, expense) => total + expense.amount, 0),
    })).filter((category) => category.value > 0)
    const byDay = new Map<number, number>()
    expenses.forEach((expense) => byDay.set(expense.date.getDate(), (byDay.get(expense.date.getDate()) ?? 0) + expense.amount))
    const trend = [...byDay.entries()].sort(([a], [b]) => a - b).reduce<Array<{ label: string; value: number }>>((points, [day, value]) => [
      ...points,
      { label: `${day}`, value: (points.at(-1)?.value ?? 0) + value },
    ], [])
    return {
      spent,
      available: Math.max(budget - spent, 0),
      budgetProgress: budget > 0 ? Math.min((spent / budget) * 100, 100) : 0,
      average: expenses.length ? spent / Math.max(new Date().getDate(), 1) : 0,
      byCategory,
      trend,
      topCategory: byCategory[0] ? [...byCategory].sort((a, b) => b.value - a.value)[0] : null,
    }
  }, [budget, expenses])

  const firstName = profile?.displayName?.trim().split(/\s+/)[0] || 'bienvenido'
  const initials = profile?.displayName?.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'FL'

  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <BrandLogo size="sm" />
        <nav aria-label="Navegación principal" className="dashboard-nav">
          <a aria-current="page" className="dashboard-nav__item dashboard-nav__item--active" href="/dashboard"><Icon name="home" />Inicio</a>
          <span className="dashboard-nav__item"><Icon name="receipt" />Gastos</span>
          <span className="dashboard-nav__item"><Icon name="target" />Presupuesto</span>
          <span className="dashboard-nav__item"><Icon name="chart" />Analytics</span>
        </nav>
        <div className="dashboard-sidebar__footer"><span className="dashboard-nav__item"><Icon name="settings" />Configuración</span><button className="dashboard-nav__item" onClick={logout} type="button"><Icon name="log-out" />Cerrar sesión</button></div>
      </aside>

      <div className="dashboard-workspace">
        <header className="dashboard-topbar">
          <div className="dashboard-mobile-brand"><BrandLogo size="sm" /></div>
          <div className="dashboard-period"><Icon name="calendar" size={17} /><span>{monthLabel}</span></div>
          <div className="dashboard-topbar__actions"><ThemeToggle onToggle={toggleTheme} theme={theme} /><IconButton icon={<Icon name="bell" size={19} />} label="Notificaciones" /><div className="dashboard-profile" title={profile?.displayName}><span>{initials}</span><div><strong>{profile?.displayName || 'Mi cuenta'}</strong><small>Perfil personal</small></div></div></div>
        </header>

        <main className="dashboard-main">
          <section className="dashboard-welcome"><div><Badge tone="primary">Resumen mensual</Badge><h1>Hola, {firstName} 👋</h1><p>Esta es la lectura de tus finanzas en {monthLabel.toLowerCase()}.</p></div><Button leadingIcon={<Icon name="plus" size={18} />} onClick={() => setQuickExpenseOpen(true)}>Nuevo gasto</Button></section>
          {error && <Alert tone="error"><strong>No pudimos sincronizar tus gastos</strong>{error}</Alert>}

          <section aria-label="Resumen del mes" className="dashboard-metrics">
            <Card className="metric-card" padding="lg"><div className="metric-card__label"><span>Gastado este mes</span><i className="metric-card__icon"><Icon name="wallet" size={18} /></i></div>{loading ? <Skeleton height="2rem" width="8rem" /> : <strong>{formatCRC(summary.spent)}</strong>}<small>{expenses.length} {expenses.length === 1 ? 'movimiento' : 'movimientos'} registrados</small></Card>
            <Card className="metric-card" padding="lg"><div className="metric-card__label"><span>Presupuesto</span><Badge tone={summary.budgetProgress >= 90 ? 'danger' : summary.budgetProgress >= 70 ? 'warning' : 'success'}>{Math.round(summary.budgetProgress)}% usado</Badge></div><strong>{formatCRC(budget)}</strong><Progress tone={summary.budgetProgress >= 90 ? 'danger' : summary.budgetProgress >= 70 ? 'warning' : 'primary'} value={summary.budgetProgress} /></Card>
            <Card className="metric-card" padding="lg"><div className="metric-card__label"><span>Disponible</span><i className="metric-card__icon metric-card__icon--accent"><Icon name="sparkles" size={18} /></i></div><strong>{formatCRC(summary.available)}</strong><small>{budget ? `${Math.max(100 - Math.round(summary.budgetProgress), 0)}% de tu presupuesto` : 'Define tu presupuesto mensual'}</small></Card>
            <Card className="metric-card metric-card--compact" padding="lg"><div className="metric-card__label"><span>Promedio diario</span><Icon name="arrow-up" size={17} /></div><strong>{formatCRC(summary.average)}</strong><small>durante este mes</small></Card>
          </section>

          <section className="dashboard-insights">
            <ChartCard className="dashboard-trend" description={`Acumulado durante ${monthLabel.toLowerCase()}`} title="Evolución del gasto"><TrendChart ariaLabel="Evolución acumulada del gasto mensual" data={summary.trend} /></ChartCard>
            <ChartCard description={summary.topCategory ? `${summary.topCategory.name} es tu categoría principal` : 'Distribución del mes'} title="Gastos por categoría"><DonutChart ariaLabel="Distribución de gastos por categoría" centerLabel="Gastado" data={summary.byCategory} /></ChartCard>
          </section>

          <section className="dashboard-recent" id="recent-expenses"><div className="dashboard-section-heading"><div><h2>Movimientos recientes</h2><p>Los últimos gastos registrados este mes.</p></div>{expenses.length > 0 && <Button onClick={() => setQuickExpenseOpen(true)} size="sm" variant="ghost">Agregar otro</Button>}</div><Card padding="none">{loading ? <div className="expense-list expense-list--loading"><Skeleton height="3.5rem" /><Skeleton height="3.5rem" /><Skeleton height="3.5rem" /></div> : expenses.length === 0 ? <EmptyState actionLabel="Registrar mi primer gasto" description="Cuando agregues un movimiento, aquí comenzará a aparecer el resumen real de tu mes." icon={<Icon name="receipt" size={26} />} onAction={() => setQuickExpenseOpen(true)} title="Tu mes empieza aquí" /> : <ul className="expense-list">{expenses.slice(0, 6).map((expense) => {
              const category = expenseCategories.find((item) => item.id === expense.categoryId) ?? expenseCategories.at(-1)!
              return <li key={expense.id}><span className="expense-list__category" style={{ color: category.color }}><Icon name="receipt" size={19} /></span><div><strong>{expense.description}</strong><small>{category.label} · {new Intl.DateTimeFormat('es-CR', { day: 'numeric', month: 'short' }).format(expense.date)}</small></div><b>-{formatCRC(expense.amount)}</b></li>
            })}</ul>}</Card></section>
        </main>
      </div>

      <nav aria-label="Navegación móvil" className="dashboard-mobile-nav"><a aria-current="page" href="/dashboard"><Icon name="home" /><span>Inicio</span></a><span><Icon name="receipt" /><span>Gastos</span></span><button aria-label="Nuevo gasto" onClick={() => setQuickExpenseOpen(true)} type="button"><Icon name="plus" /></button><span><Icon name="target" /><span>Presupuesto</span></span><span><Icon name="chart" /><span>Analytics</span></span></nav>
      {user && <QuickExpenseDialog onClose={() => setQuickExpenseOpen(false)} open={quickExpenseOpen} userId={user.uid} />}
    </div>
  )
}
