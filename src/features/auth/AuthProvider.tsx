import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth'
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { auth, db, googleProvider } from '../../lib/firebase/config'
import { AuthContext, type AuthContextValue, type OnboardingData, type UserProfile } from './auth-context'
import { getFirebaseErrorMessage } from './firebase-errors'

const profileRef = (uid: string) => doc(db, 'users', uid)

async function readProfile(user: User): Promise<UserProfile | null> {
  const snapshot = await getDoc(profileRef(user.uid))
  return snapshot.exists() ? snapshot.data() as UserProfile : null
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [profileError, setProfileError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => onAuthStateChanged(auth, async (currentUser) => {
    setUser(currentUser)
    setProfileError(null)
    if (!currentUser) {
      setProfile(null)
      setLoading(false)
      return
    }

    try {
      setProfile(await readProfile(currentUser))
    } catch (error) {
      setProfile(null)
      setProfileError(getFirebaseErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }), [])

  const value = useMemo<AuthContextValue>(() => ({
    user,
    profile,
    profileError,
    loading,
    signInWithEmail: async (email, password) => {
      await signInWithEmailAndPassword(auth, email, password)
    },
    registerWithEmail: async (name, email, password) => {
      const credential = await createUserWithEmailAndPassword(auth, email, password)
      await updateProfile(credential.user, { displayName: name })
      const initialProfile: UserProfile = {
        displayName: name,
        email,
        onboardingComplete: false,
        currency: 'CRC',
      }
      await setDoc(profileRef(credential.user.uid), {
        ...initialProfile,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
      setProfile(initialProfile)
    },
    signInWithGoogle: async () => {
      const credential = await signInWithPopup(auth, googleProvider)
      const existingProfile = await readProfile(credential.user)
      if (existingProfile) {
        setProfile(existingProfile)
        return
      }

      const initialProfile: UserProfile = {
        displayName: credential.user.displayName ?? '',
        email: credential.user.email ?? '',
        onboardingComplete: false,
        currency: 'CRC',
      }
      await setDoc(profileRef(credential.user.uid), {
        ...initialProfile,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
      setProfile(initialProfile)
    },
    resetPassword: async (email) => {
      await sendPasswordResetEmail(auth, email)
    },
    completeOnboarding: async (data: OnboardingData) => {
      if (!auth.currentUser) throw new Error('auth/user-not-found')
      const completedProfile: UserProfile = {
        displayName: data.displayName,
        email: auth.currentUser.email ?? '',
        onboardingComplete: true,
        goal: data.goal,
        monthlyBudget: data.monthlyBudget,
        currency: 'CRC',
      }
      await setDoc(profileRef(auth.currentUser.uid), {
        ...completedProfile,
        updatedAt: serverTimestamp(),
      }, { merge: true })
      setProfile(completedProfile)
      setProfileError(null)
      try {
        await updateProfile(auth.currentUser, { displayName: data.displayName })
      } catch {
        // Firestore is the source of truth for the Fluxo profile. A delayed
        // Authentication display-name update must not undo a saved onboarding.
      }
    },
    logout: async () => {
      await signOut(auth)
    },
  }), [loading, profile, profileError, user])

  return <AuthContext value={value}>{children}</AuthContext>
}
