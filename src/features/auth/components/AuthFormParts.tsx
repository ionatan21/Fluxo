import { Button } from '../../../shared/ui'
import './auth-form.css'

type GoogleButtonProps = {
  onClick: () => void
  loading?: boolean
  label?: string
}

export function GoogleButton({ onClick, loading = false, label = 'Continuar con Google' }: GoogleButtonProps) {
  return (
    <Button fullWidth leadingIcon={<span className="google-mark" aria-hidden="true">G</span>}
      loading={loading} onClick={onClick} type="button" variant="secondary">
      {label}
    </Button>
  )
}

export function AuthDivider() {
  return <div className="auth-divider" role="separator"><span>o continúa con correo</span></div>
}

