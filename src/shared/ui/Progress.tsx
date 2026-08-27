import './ui.css'

type ProgressProps = { value: number; max?: number; label?: string; showValue?: boolean; tone?: 'primary' | 'warning' | 'danger' }

export function Progress({ value, max = 100, label, showValue = false, tone = 'primary' }: ProgressProps) {
  const safeValue = Math.min(Math.max(value, 0), max)
  const percentage = max > 0 ? Math.round((safeValue / max) * 100) : 0
  return (
    <div className="ui-progress">
      {(label || showValue) && <div className="ui-progress__meta"><span>{label}</span>{showValue && <span>{percentage}%</span>}</div>}
      <div aria-label={label} aria-valuemax={max} aria-valuemin={0} aria-valuenow={safeValue}
        className="ui-progress__track" role="progressbar">
        <span className={`ui-progress__bar ui-progress__bar--${tone}`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  )
}
