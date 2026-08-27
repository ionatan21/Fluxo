import type { InputHTMLAttributes, SelectHTMLAttributes } from 'react'
import { Icon } from './Icon'
import './ui.css'

type SharedFieldProps = { label: string; hint?: string; error?: string }
type InputProps = InputHTMLAttributes<HTMLInputElement> & SharedFieldProps & { prefix?: string }

export function Input({ label, hint, error, prefix, className = '', id, ...props }: InputProps) {
  const fieldId = id ?? `field-${label.toLowerCase().replace(/\s+/g, '-')}`
  const descriptionId = error || hint ? `${fieldId}-description` : undefined
  return (
    <div className={`ui-field ${error ? 'ui-field--error' : ''} ${className}`.trim()}>
      <label className="ui-field__label" htmlFor={fieldId}>{label}</label>
      <div className="ui-field__control-wrap">
        {prefix && <span className="ui-field__prefix">{prefix}</span>}
        <input aria-describedby={descriptionId} aria-invalid={Boolean(error)}
          className={`ui-field__control ${prefix ? 'ui-field__control--prefixed' : ''}`} id={fieldId} {...props} />
      </div>
      {(error || hint) && <span className="ui-field__message" id={descriptionId}>{error ?? hint}</span>}
    </div>
  )
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & SharedFieldProps

export function Select({ label, hint, error, className = '', id, children, ...props }: SelectProps) {
  const fieldId = id ?? `field-${label.toLowerCase().replace(/\s+/g, '-')}`
  const descriptionId = error || hint ? `${fieldId}-description` : undefined
  return (
    <div className={`ui-field ${error ? 'ui-field--error' : ''} ${className}`.trim()}>
      <label className="ui-field__label" htmlFor={fieldId}>{label}</label>
      <div className="ui-field__control-wrap">
        <select aria-describedby={descriptionId} aria-invalid={Boolean(error)}
          className="ui-field__control ui-field__select" id={fieldId} {...props}>{children}</select>
        <Icon className="ui-field__chevron" name="chevron-down" size={18} />
      </div>
      {(error || hint) && <span className="ui-field__message" id={descriptionId}>{error ?? hint}</span>}
    </div>
  )
}

