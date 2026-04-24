import { useState } from 'react'
import type { FormEvent } from 'react'
import { createExpense } from '../api/expenses'
import type { ExpenseForm as ExpenseFormState } from '../types'
import { today } from '../utils/date'

const emptyForm = (): ExpenseFormState => ({
  amount: '',
  category: '',
  description: '',
  date: today(),
})

export const useExpenseForm = (
  onSaved: () => Promise<void>,
  onError: (message: string) => void,
) => {
  const [form, setForm] = useState(emptyForm)
  const [isSaving, setIsSaving] = useState(false)

  const updateForm = (field: keyof ExpenseFormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const submitExpense = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSaving(true)
    try {
      await createExpense(form)
      setForm(emptyForm())
      await onSaved()
    } catch (error) {
      onError(error instanceof Error ? error.message : 'Unable to save expense')
    } finally {
      setIsSaving(false)
    }
  }
  return { form, isSaving, submitExpense, updateForm }
}
