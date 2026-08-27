import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyBZX0-jRQdCEPvVAMr7e7LHKlwY6tNuvM0',
  authDomain: 'fluxo-36d4c.firebaseapp.com',
  projectId: 'fluxo-36d4c',
  storageBucket: 'fluxo-36d4c.firebasestorage.app',
  messagingSenderId: '329475729367',
  appId: '1:329475729367:web:d0f523b7f9a6f1e30e4d92',
}

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export const googleProvider = new GoogleAuthProvider()

googleProvider.setCustomParameters({ prompt: 'select_account' })

