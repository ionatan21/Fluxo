import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Button, Icon, Input } from '../../../shared/ui'
import { AuthLayout } from '../../../shared/layout/AuthLayout'
import { getFirebaseErrorMessage } from '../firebase-errors'
import { useAuth } from '../useAuth'

export function ForgotPasswordPage() {
  const { resetPassword } = useAuth()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      await resetPassword(email.trim())
      setSent(true)
    } catch (authError) {
      setError(getFirebaseErrorMessage(authError))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Recupera tu acceso" description="Te enviaremos un enlace seguro para crear una nueva contraseña."
      footer={<Link to="/login">Volver al inicio de sesión</Link>}>
      {sent ? (
        <div className="auth-success">
          <Alert title="Revisa tu correo" tone="success">Enviamos las instrucciones a {email}. El mensaje puede tardar unos minutos.</Alert>
          <Button fullWidth leadingIcon={<Icon name="arrow-right" size={18} />} onClick={() => setSent(false)} variant="secondary">
            Usar otro correo
          </Button>
        </div>
      ) : (
        <form className="auth-form" onSubmit={submit}>
          {error && <Alert tone="error">{error}</Alert>}
          <Input autoComplete="email" hint="Usa el correo asociado a tu cuenta" label="Correo electrónico"
            onChange={(event) => setEmail(event.target.value)} placeholder="tu@correo.com" required type="email" value={email} />
          <Button fullWidth loading={loading} type="submit">Enviar enlace de recuperación</Button>
        </form>
      )}
    </AuthLayout>
  )
}
