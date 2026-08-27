import { useEffect, useMemo, useState } from 'react'
import { Timestamp, addDoc, collection, onSnapshot, query, serverTimestamp, where } from 'firebase/firestore'
import { db } from '../../lib/firebase/config'
import { getFirebaseErrorMessage } from '../auth/firebase-errors'

export const expenseCategories = [
  { id: 'food', label: 'Alimentación', color: 'var(--color-chart-1)' },
  { id: 'housing', label: 'Vivienda', color: 'var(--color-chart-2)' },
  { id: 'transport', label: 'Transporte', color: 'var(--color-chart-3)' },
  { id: 'health', label: 'Salud', color: 'var(--color-chart-4)' },
  { id: 'entertainment', label: 'Entretenimiento', color: 'var(--color-chart-5)' },
  { id: 'other', label: 'Otros', color: 'var(--color-chart-6)' },
] as const

export type ExpenseCategoryId = typeof expenseCategories[number]['id']
export type DashboardExpense = { id: string; description: string; amount: number; categoryId: ExpenseCategoryId; date: Date }

const monthKeyFor = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`

function expenseDate(value: unknown) {
  if (value instanceof Timestamp) return value.toDate()
  if (typeof value === 'string' || typeof value === 'number') {
    const parsed = new Date(value)
    if (!Number.isNaN(parsed.getTime())) return parsed
  }
  return new Date()
}

export function useDashboardExpenses(userId?: string) {
  const [expenses, setExpenses] = useState<DashboardExpense[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const currentMonthKey = monthKeyFor(new Date())

  useEffect(() => {
    if (!userId) return
    const expensesQuery = query(collection(db, 'expenses'), where('userId', '==', userId))
    return onSnapshot(expensesQuery, (snapshot) => {
      const next = snapshot.docs.map((expenseDocument) => {
        const data = expenseDocument.data()
        return {
          id: expenseDocument.id,
          description: String(data.description ?? 'Gasto'),
          amount: Number(data.amount ?? 0),
          categoryId: expenseCategories.some((category) => category.id === data.categoryId) ? data.categoryId as ExpenseCategoryId : 'other',
          date: expenseDate(data.date),
        }
      }).filter((expense) => monthKeyFor(expense.date) === currentMonthKey)
        .sort((a, b) => b.date.getTime() - a.date.getTime())
      setExpenses(next)
      setError(null)
      setLoading(false)
    }, (snapshotError) => { setError(getFirebaseErrorMessage(snapshotError)); setLoading(false) })
  }, [currentMonthKey, userId])

  return useMemo(() => ({ expenses, loading, error }), [error, expenses, loading])
}

type NewExpense = { userId: string; description: string; amount: number; categoryId: ExpenseCategoryId; date: string }

export async function createExpense(expense: NewExpense) {
  const date = new Date(`${expense.date}T12:00:00`)
  await addDoc(collection(db, 'expenses'), {
    ...expense,
    date: Timestamp.fromDate(date),
    monthKey: monthKeyFor(date),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}
