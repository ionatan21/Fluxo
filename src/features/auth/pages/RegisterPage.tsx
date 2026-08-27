import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Button, Input } from '../../../shared/ui'
import { AuthLayout } from '../../../shared/layout/AuthLayout'
import { AuthDivider, GoogleButton } from '../components/AuthFormParts'
import { getFirebaseErrorMessage } from '../firebase-errors'
import { useAuth } from '../useAuth'

export function RegisterPage() {
  const { registerWithEmail, signInWithGoogle } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [accepted, setAccepted] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState<'email' | 'google' | null>(null)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.')
      return
    }
    if (password !== confirmation) {
      setError('Las contraseñas no coinciden.')
      return
    }
    if (!accepted) {
      setError('Debes aceptar los términos para crear tu cuenta.')
      return
    }

    setError('')
    setLoading('email')
    try {
      await registerWithEmail(name.trim(), email.trim(), password)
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
    <AuthLayout title="Crea tu cuenta" description="Empieza a entender tus finanzas con una vista simple y privada."
      footer={<>¿Ya tienes una cuenta? <Link to="/login">Inicia sesión</Link></>}>
      <div className="auth-form">
        {error && <Alert tone="error">{error}</Alert>}
        <GoogleButton label="Registrarme con Google" loading={loading === 'google'} onClick={googleSignIn} />
        <AuthDivider />
        <form className="auth-form" onSubmit={submit}>
          <Input autoComplete="name" label="Nombre" onChange={(event) => setName(event.target.value)}
            placeholder="¿Cómo quieres que te llamemos?" required value={name} />
          <Input autoComplete="email" label="Correo electrónico" onChange={(event) => setEmail(event.target.value)}
            placeholder="tu@correo.com" required type="email" value={email} />
          <Input autoComplete="new-password" hint="Mínimo 6 caracteres" label="Contraseña"
            onChange={(event) => setPassword(event.target.value)} placeholder="Crea una contraseña" required type="password" value={password} />
          <Input autoComplete="new-password" label="Confirmar contraseña" onChange={(event) => setConfirmation(event.target.value)}
            placeholder="Repite tu contraseña" required type="password" value={confirmation} />
          <label className="auth-consent">
            <input checked={accepted} onChange={(event) => setAccepted(event.target.checked)} required type="checkbox" />
            <span>Acepto los <a href="#terminos">términos de uso</a> y la <a href="#privacidad">política de privacidad</a>.</span>
          </label>
          <Button fullWidth loading={loading === 'email'} type="submit">Crear mi cuenta</Button>
        </form>
      </div>
    </AuthLayout>
  )
}

