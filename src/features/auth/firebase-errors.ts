import { FirebaseError } from 'firebase/app'

const messages: Record<string, string> = {
  'auth/email-already-in-use': 'Ya existe una cuenta con este correo.',
  'auth/invalid-credential': 'El correo o la contraseña no son correctos.',
  'auth/invalid-email': 'Ingresa un correo electrónico válido.',
  'auth/network-request-failed': 'No pudimos conectarnos en este momento. Revisa tu conexión e inténtalo nuevamente.',
  'auth/popup-closed-by-user': 'La ventana de Google se cerró antes de completar el acceso.',
  'auth/popup-blocked': 'El navegador bloqueó la ventana de Google. Permite ventanas emergentes e inténtalo nuevamente.',
  'auth/too-many-requests': 'Se realizaron demasiados intentos. Espera unos minutos.',
  'auth/unauthorized-domain': 'No es posible iniciar sesión desde esta dirección. Inténtalo nuevamente más tarde.',
  'auth/user-disabled': 'Esta cuenta está deshabilitada.',
  'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
  'permission-denied': 'No pudimos acceder a tu información. Cierra sesión, vuelve a ingresar e inténtalo nuevamente.',
  'firestore/permission-denied': 'No pudimos acceder a tu información. Cierra sesión, vuelve a ingresar e inténtalo nuevamente.',
  'failed-precondition': 'No pudimos preparar tu información en este momento. Inténtalo nuevamente más tarde.',
  'firestore/failed-precondition': 'No pudimos preparar tu información en este momento. Inténtalo nuevamente más tarde.',
  'unavailable': 'El servicio no está disponible en este momento. Revisa tu conexión e inténtalo nuevamente.',
  'firestore/unavailable': 'El servicio no está disponible en este momento. Revisa tu conexión e inténtalo nuevamente.',
}

export function getFirebaseErrorMessage(error: unknown) {
  if (error instanceof FirebaseError) return messages[error.code] ?? 'No pudimos completar la solicitud. Inténtalo nuevamente.'
  if (error instanceof Error && error.message.startsWith('auth/')) return messages[error.message] ?? 'Tu sesión ya no está disponible. Inicia sesión nuevamente.'
  return 'Ocurrió un error inesperado. Inténtalo nuevamente.'
}
