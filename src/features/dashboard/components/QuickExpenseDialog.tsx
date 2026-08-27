import { useEffect, useState, type FormEvent } from 'react'
import { Alert, Button, Icon, Input, Select } from '../../../shared/ui'
import { getFirebaseErrorMessage } from '../../auth/firebase-errors'
import { createExpense, expenseCategories, type ExpenseCategoryId } from '../dashboard-data'

type QuickExpenseDialogProps = { open: boolean; userId: string; onClose: () => void }
const today = () => { const date = new Date(); return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}` }

export function QuickExpenseDialog({ open, userId, onClose }: QuickExpenseDialogProps) {
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [categoryId, setCategoryId] = useState<ExpenseCategoryId>('food')
  const [date, setDate] = useState(today)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!open) return
    const closeWithEscape = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', closeWithEscape)
    return () => window.removeEventListener('keydown', closeWithEscape)
  }, [onClose, open])
  if (!open) return null

  const save = async (event: FormEvent) => {
    event.preventDefault()
    const numericAmount = Number(amount.replace(/[^0-9]/g, ''))
    if (!description.trim() || numericAmount <= 0) { setError('Agrega una descripción y un monto mayor que cero.'); return }
    setSaving(true); setError('')
    try {
      await createExpense({ userId, description: description.trim(), amount: numericAmount, categoryId, date })
      setDescription(''); setAmount(''); setCategoryId('food'); setDate(today()); setSaving(false); onClose()
    } catch (saveError) { setError(getFirebaseErrorMessage(saveError)); setSaving(false) }
  }

  return (
    <div className="expense-dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section aria-labelledby="quick-expense-title" aria-modal="true" className="expense-dialog" role="dialog">
        <div className="expense-dialog__header"><div><span>Registro rápido</span><h2 id="quick-expense-title">Nuevo gasto</h2></div><button aria-label="Cerrar" className="expense-dialog__close" onClick={onClose} type="button"><Icon name="x" /></button></div>
        <form className="expense-dialog__form" onSubmit={save}>
          {error && <Alert tone="error">{error}</Alert>}
          <Input autoFocus label="Descripción" onChange={(event) => setDescription(event.target.value)} placeholder="Ej. Almuerzo" value={description} />
          <Input inputMode="numeric" label="Monto" onChange={(event) => setAmount(event.target.value.replace(/[^0-9]/g, ''))} placeholder="8500" prefix="₡" value={amount} />
          <div className="expense-dialog__row"><Select label="Categoría" onChange={(event) => setCategoryId(event.target.value as ExpenseCategoryId)} value={categoryId}>{expenseCategories.map((category) => <option key={category.id} value={category.id}>{category.label}</option>)}</Select><Input label="Fecha" max={today()} onChange={(event) => setDate(event.target.value)} type="date" value={date} /></div>
          <div className="expense-dialog__actions"><Button onClick={onClose} type="button" variant="secondary">Cancelar</Button><Button loading={saving} type="submit">Guardar gasto</Button></div>
        </form>
      </section>
    </div>
  )
}
