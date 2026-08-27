import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Button, Input } from '../../../shared/ui'
import { AuthLayout } from '../../../shared/layout/AuthLayout'
import { AuthDivider, GoogleButton } from '../components/AuthFormParts'
import { getFirebaseErrorMessage } from '../firebase-errors'
import { useAuth } from '../useAuth'

export function LoginPage() {
  const { signInWithEmail, signInWithGoogle } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState<'email' | 'google' | null>(null)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setLoading('email')
    try {
      await signInWithEmail(email.trim(), password)
    } catch (authError) {
      setError(getFirebaseErrorMessage(authError))
      setLoading(null)
    }
  }

  const googleSignIn = async () => {
    setError('')
    setLoading('google')
    try {
      await signInWithGoogle()
    } catch (authError) {
      setError(getFirebaseErrorMessage(authError))
      setLoading(null)
    }
  }

  return (
    <AuthLayout title="Qué bueno verte de nuevo" description="Ingresa para revisar cómo va tu dinero este mes."
      footer={<>¿Todavía no tienes una cuenta? <Link to="/register">Créala gratis</Link></>}>
      <div className="auth-form">
        {error && <Alert tone="error">{error}</Alert>}
        <GoogleButton loading={loading === 'google'} onClick={googleSignIn} />
        <AuthDivider />
        <form className="auth-form" onSubmit={submit}>
          <Input autoComplete="email" label="Correo electrónico" onChange={(event) => setEmail(event.target.value)}
            placeholder="tu@correo.com" required type="email" value={email} />
          <Input autoComplete="current-password" label="Contraseña" onChange={(event) => setPassword(event.target.value)}
            placeholder="Tu contraseña" required type="password" value={password} />
          <div className="auth-form__row">
            <span />
            <Link className="auth-form__link" to="/forgot-password">¿Olvidaste tu contraseña?</Link>
          </div>
          <Button fullWidth loading={loading === 'email'} type="submit">Iniciar sesión</Button>
        </form>
      </div>
    </AuthLayout>
  )
}

