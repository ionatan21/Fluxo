export const chartColors = [
  'var(--color-chart-1)',
  'var(--color-chart-2)',
  'var(--color-chart-3)',
  'var(--color-chart-4)',
  'var(--color-chart-5)',
  'var(--color-chart-6)',
] as const

export type ValueFormatter = (value: number) => string

export const formatCRC: ValueFormatter = (value) => new Intl.NumberFormat('es-CR', {
  style: 'currency',
  currency: 'CRC',
  currencyDisplay: 'narrowSymbol',
  maximumFractionDigits: 0,
}).format(value)

export const formatCompactNumber = (value: number) => new Intl.NumberFormat('es-CR', {
  notation: 'compact',
  maximumFractionDigits: 1,
}).format(value)

