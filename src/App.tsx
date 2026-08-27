import { useState, type CSSProperties } from 'react'
import { Badge, BrandLogo, Button, Card, EmptyState, Icon, IconButton, Input, Progress, Select, Skeleton, Tabs } from './shared/ui'
import { CategoryBarChart, ChartCard, DonutChart, TrendChart } from './shared/ui/Charts'
import { ThemeToggle } from './shared/theme/ThemeToggle'
import { useTheme } from './shared/theme/useTheme'
import './App.css'

const tabs = [
  { id: 'month', label: 'Este mes' },
  { id: 'last-month', label: 'Mes anterior' },
  { id: 'year', label: 'Este año' },
]

const categoryData = [
  { name: 'Alimentación', value: 120000 },
  { name: 'Vivienda', value: 100000 },
  { name: 'Transporte', value: 65000 },
  { name: 'Ocio', value: 42000 },
  { name: 'Hormiga', value: 35420 },
]

const trendData = [
  { label: '1 Ago', value: 12500 },
  { label: '5 Ago', value: 48000 },
  { label: '10 Ago', value: 96000 },
  { label: '15 Ago', value: 172000 },
  { label: '20 Ago', value: 254000 },
  { label: '25 Ago', value: 348000 },
  { label: 'Hoy', value: 425350 },
]

function App() {
  const [activeTab, setActiveTab] = useState('month')
  const { theme, toggleTheme } = useTheme()
  return (
    <div className="showcase">
      <header className="showcase__header">
        <div className="showcase__header-inner">
          <BrandLogo size="sm" />
          <div className="showcase__header-actions">
            <Badge tone="primary">Design system · v0.2</Badge>
            <ThemeToggle onToggle={toggleTheme} theme={theme} />
          </div>
        </div>
      </header>

      <main className="showcase__main">
        <section className="showcase__intro">
          <p className="showcase__eyebrow">Fundamentos visuales</p>
          <h1>Finanzas claras, sin ruido.</h1>
          <p>Una base de componentes accesibles y tokens compartidos para que cada pantalla de Fluxo se sienta parte del mismo producto.</p>
        </section>

        <div className="showcase__grid">
          <Card className="showcase__section showcase__section--wide" padding="lg">
            <h2>Identidad de color</h2>
            <p className="showcase__section-description">Verde petróleo para confianza, lima para progreso y neutros cálidos para reducir fatiga visual.</p>
            <div className="showcase__palette">
              <div className="swatch" style={{ '--swatch': 'var(--color-primary-800)' } as CSSProperties}>Primary 800</div>
              <div className="swatch" style={{ '--swatch': 'var(--color-primary-600)' } as CSSProperties}>Primary 600</div>
              <div className="swatch" style={{ '--swatch': 'var(--color-primary-300)', '--swatch-text': 'var(--color-neutral-900)' } as CSSProperties}>Primary 300</div>
              <div className="swatch" style={{ '--swatch': 'var(--color-accent-400)', '--swatch-text': 'var(--color-neutral-900)' } as CSSProperties}>Accent 400</div>
              <div className="swatch" style={{ '--swatch': 'var(--color-neutral-900)' } as CSSProperties}>Neutral 900</div>
            </div>
          </Card>

          <Card className="showcase__section showcase__section--wide" padding="lg">
            <h2>Marca</h2>
            <p className="showcase__section-description">Variantes oficiales con selección automática según el tema.</p>
            <div className="showcase__brand-grid">
              <div className="showcase__brand-sample showcase__brand-sample--light">
                <BrandLogo size="md" variant="black" />
                <span>Sobre superficie clara</span>
              </div>
              <div className="showcase__brand-sample showcase__brand-sample--dark">
                <BrandLogo size="md" variant="white" />
                <span>Sobre superficie oscura</span>
              </div>
            </div>
          </Card>

          <section className="showcase__section showcase__section--wide showcase__charts-section">
            <div className="showcase__section-heading">
              <div>
                <h2>Visualización de datos</h2>
                <p className="showcase__section-description">Gráficos Recharts conectados a los tokens, formatos y estados del sistema.</p>
              </div>
              <Badge tone="primary">Recharts</Badge>
            </div>
            <div className="showcase__charts-grid">
              <ChartCard description="¿Dónde se está yendo tu dinero?" title="Gastos por categoría">
                <DonutChart ariaLabel="Distribución de gastos por categoría" data={categoryData} centerLabel="Gastado" />
              </ChartCard>
              <ChartCard description="Acumulado durante agosto" title="Evolución del gasto">
                <TrendChart ariaLabel="Evolución acumulada del gasto durante agosto" data={trendData} />
              </ChartCard>
              <ChartCard className="showcase__chart-wide" description="Comparación rápida de las categorías principales" title="Categorías principales">
                <CategoryBarChart ariaLabel="Comparación del gasto entre categorías" data={categoryData.slice(0, 4)} />
              </ChartCard>
            </div>
          </section>

          <Card className="showcase__section" padding="lg">
            <h2>Acciones</h2><p className="showcase__section-description">Jerarquías claras para cada tipo de decisión.</p>
            <div className="showcase__stack">
              <div className="showcase__row">
                <Button leadingIcon={<Icon name="plus" size={18} />}>Nuevo gasto</Button>
                <Button variant="secondary">Cancelar</Button><Button variant="ghost">Ver detalles</Button>
              </div>
              <div className="showcase__row">
                <Button loading size="sm">Guardando</Button><Button variant="danger" size="sm">Eliminar</Button>
                <IconButton icon={<Icon name="x" />} label="Cerrar" />
              </div>
            </div>
          </Card>

          <Card className="showcase__section" padding="lg">
            <h2>Indicadores</h2><p className="showcase__section-description">Estados semánticos que no dependen solo del color.</p>
            <div className="showcase__stack">
              <div className="showcase__row">
                <Badge tone="success">Dentro del presupuesto</Badge><Badge tone="warning">Cerca del límite</Badge><Badge tone="danger">Excedido</Badge>
              </div>
              <Progress label="Presupuesto mensual" showValue value={65} />
              <Progress label="Alimentación" showValue tone="warning" value={82} />
            </div>
          </Card>

          <Card className="showcase__section showcase__section--wide" padding="lg">
            <h2>Campos de formulario</h2><p className="showcase__section-description">Controles cómodos en móvil, con ayuda, errores y foco visible.</p>
            <div className="showcase__form-grid">
              <Input label="Monto" prefix="₡" placeholder="0" inputMode="numeric" hint="Ingresa el total pagado" />
              <Select label="Categoría" defaultValue="food"><option value="food">Alimentación</option><option value="transport">Transporte</option><option value="small">Gastos hormiga</option></Select>
              <Input label="Descripción" placeholder="Ej. Café y repostería" />
              <Input label="Ejemplo con error" defaultValue="-500" error="El monto debe ser mayor que cero" />
            </div>
          </Card>

          <Card className="showcase__section" padding="lg">
            <div className="metric-card__header">
              <div><p className="metric-card__label">Gastado este mes</p><p className="metric-card__value">₡425,350</p></div>
              <Badge tone="success"><Icon name="arrow-up" size={13} /> 8.4%</Badge>
            </div>
            <Progress value={65} />
            <div className="metric-card__meta"><span>65% del presupuesto</span><span>₡224,650 disponible</span></div>
          </Card>

          <Card className="showcase__section" padding="lg">
            <h2>Filtros</h2><p className="showcase__section-description">Tabs controladas y navegables con teclado.</p>
            <Tabs items={tabs} label="Periodo del resumen" onChange={setActiveTab} value={activeTab} />
          </Card>

          <Card className="showcase__section" padding="none">
            <EmptyState actionLabel="Registrar gasto" description="Registra tu primer gasto para comenzar a visualizar tus finanzas."
              icon={<Icon name="sparkles" size={26} />} title="Todo comienza aquí" />
          </Card>

          <Card className="showcase__section" padding="lg">
            <h2>Estado de carga</h2><p className="showcase__section-description">Mantiene estable la composición mientras llegan los datos.</p>
            <div className="showcase__loading">
              <Skeleton height={48} radius="var(--radius-full)" width={48} />
              <div className="showcase__stack"><Skeleton width="42%" /><Skeleton height="0.75rem" width="78%" /></div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}

export default App
