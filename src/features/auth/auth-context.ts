import { createContext } from 'react'
import type { User } from 'firebase/auth'

export type FinancialGoal = 'control' | 'save' | 'both'

export type UserProfile = {
  displayName: string
  email: string
  onboardingComplete: boolean
  goal?: FinancialGoal
  monthlyBudget?: number
  currency: 'CRC'
}

export type OnboardingData = {
  displayName: string
  goal: FinancialGoal
  monthlyBudget: number
}

export type AuthContextValue = {
  user: User | null
  profile: UserProfile | null
  profileError: string | null
  loading: boolean
  signInWithEmail: (email: string, password: string) => Promise<void>
  registerWithEmail: (name: string, email: string, password: string) => Promise<void>
  signInWithGoogle: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
  completeOnboarding: (data: OnboardingData) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
