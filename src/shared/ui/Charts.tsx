import type { ReactNode } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Card } from './Card'
import { chartColors, formatCompactNumber, formatCRC, type ValueFormatter } from './chartUtils'
import './charts.css'

export type ChartDatum = {
  name: string
  value: number
  color?: string
}

export type TrendDatum = {
  label: string
  value: number
}

type TooltipEntry = {
  color?: string
  dataKey?: string | number
  name?: string | number
  value?: string | number
}

type ChartTooltipProps = {
  active?: boolean
  label?: string | number
  payload?: readonly TooltipEntry[]
  valueFormatter: ValueFormatter
  hideLabel?: boolean
}

function ChartTooltip({ active, label, payload, valueFormatter, hideLabel = false }: ChartTooltipProps) {
  if (!active || !payload?.length) return null

  return (
    <div className="ui-chart-tooltip">
      {!hideLabel && label !== undefined && <p className="ui-chart-tooltip__label">{label}</p>}
      <div className="ui-chart-tooltip__items">
        {payload.map((entry, index) => (
          <div className="ui-chart-tooltip__item" key={`${entry.dataKey ?? entry.name}-${index}`}>
            <span className="ui-chart-tooltip__dot" style={{ background: entry.color ?? chartColors[index % chartColors.length] }} />
            <span>{entry.name}</span>
            <strong>{valueFormatter(Number(entry.value ?? 0))}</strong>
          </div>
        ))}
      </div>
    </div>
  )
}

type ChartCardProps = {
  title: string
  description?: string
  action?: ReactNode
  children: ReactNode
  className?: string
}

export function ChartCard({ title, description, action, children, className = '' }: ChartCardProps) {
  return (
    <Card className={`ui-chart-card ${className}`.trim()} padding="lg">
      <div className="ui-chart-card__header">
        <div>
          <h3>{title}</h3>
          {description && <p>{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </Card>
  )
}

type DonutChartProps = {
  data: ChartDatum[]
  ariaLabel: string
  centerLabel?: string
  valueFormatter?: ValueFormatter
}

export function DonutChart({ data, ariaLabel, centerLabel = 'Total', valueFormatter = formatCRC }: DonutChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0)
  if (!data.length || total === 0) return <ChartEmptyState />

  return (
    <div aria-label={ariaLabel} className="ui-chart ui-chart--donut" role="img">
      <div className="ui-chart__donut-plot">
        <ResponsiveContainer height="100%" width="100%">
          <PieChart>
            <Pie cornerRadius={6} data={data} dataKey="value" innerRadius="66%" nameKey="name"
              outerRadius="88%" paddingAngle={3} stroke="none">
              {data.map((item, index) => <Cell fill={item.color ?? chartColors[index % chartColors.length]} key={item.name} />)}
            </Pie>
            <Tooltip content={<ChartTooltip hideLabel valueFormatter={valueFormatter} />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="ui-chart__donut-center">
          <span>{centerLabel}</span>
          <strong>{valueFormatter(total)}</strong>
        </div>
      </div>
      <ul className="ui-chart-legend" aria-label="Leyenda">
        {data.map((item, index) => (
          <li key={item.name}>
            <span className="ui-chart-legend__dot" style={{ background: item.color ?? chartColors[index % chartColors.length] }} />
            <span>{item.name}</span>
            <strong>{total > 0 ? Math.round((item.value / total) * 100) : 0}%</strong>
          </li>
        ))}
      </ul>
    </div>
  )
}

type TrendChartProps = {
  data: TrendDatum[]
  ariaLabel: string
  valueFormatter?: ValueFormatter
}

export function TrendChart({ data, ariaLabel, valueFormatter = formatCRC }: TrendChartProps) {
  if (!data.length) return <ChartEmptyState />

  return (
    <div aria-label={ariaLabel} className="ui-chart ui-chart--cartesian" role="img">
      <ResponsiveContainer height="100%" width="100%">
        <AreaChart data={data} margin={{ top: 8, right: 6, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="fluxo-trend-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.28} />
              <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--color-chart-grid)" strokeDasharray="3 5" vertical={false} />
          <XAxis axisLine={false} dataKey="label" minTickGap={24} tick={{ fill: 'var(--color-chart-axis)', fontSize: 12 }} tickLine={false} />
          <YAxis axisLine={false} tick={{ fill: 'var(--color-chart-axis)', fontSize: 12 }} tickFormatter={formatCompactNumber} tickLine={false} width={44} />
          <Tooltip content={<ChartTooltip valueFormatter={valueFormatter} />} cursor={{ stroke: 'var(--color-chart-1)', strokeDasharray: '4 4' }} />
          <Area activeDot={{ fill: 'var(--color-surface)', stroke: 'var(--color-chart-1)', strokeWidth: 3, r: 5 }}
            dataKey="value" fill="url(#fluxo-trend-fill)" name="Gasto" stroke="var(--color-chart-1)" strokeWidth={3} type="monotone" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

type CategoryBarChartProps = {
  data: ChartDatum[]
  ariaLabel: string
  valueFormatter?: ValueFormatter
}

export function CategoryBarChart({ data, ariaLabel, valueFormatter = formatCRC }: CategoryBarChartProps) {
  if (!data.length) return <ChartEmptyState />

  return (
    <div aria-label={ariaLabel} className="ui-chart ui-chart--cartesian" role="img">
      <ResponsiveContainer height="100%" width="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 6, bottom: 0, left: 0 }}>
          <CartesianGrid horizontal={false} stroke="var(--color-chart-grid)" strokeDasharray="3 5" />
          <XAxis axisLine={false} hide type="number" />
          <YAxis axisLine={false} dataKey="name" tick={{ fill: 'var(--color-chart-axis)', fontSize: 12 }} tickLine={false} type="category" width={88} />
          <Tooltip content={<ChartTooltip hideLabel valueFormatter={valueFormatter} />} cursor={{ fill: 'var(--color-chart-cursor)' }} />
          <Bar dataKey="value" name="Gasto" radius={[0, 6, 6, 0]}>
            {data.map((item, index) => <Cell fill={item.color ?? chartColors[index % chartColors.length]} key={item.name} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function ChartEmptyState() {
  return (
    <div className="ui-chart-empty" role="status">
      <span className="ui-chart-empty__graphic" aria-hidden="true"><i /><i /><i /><i /></span>
      <strong>Sin datos para mostrar</strong>
      <span>Los datos aparecerán cuando registres movimientos.</span>
    </div>
  )
}
