import type { FormEvent } from 'react'
import { categoryOptions } from '../constants'
import type { ExpenseForm as ExpenseFormState } from '../types'
import { sanitizeAmount } from '../utils/money'
import { CategoryDropdown } from './CategoryDropdown'

type Props = {
  form: ExpenseFormState
  isSaving: boolean
  onChange: (field: keyof ExpenseFormState, value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export function ExpenseForm({ form, isSaving, onChange, onSubmit }: Props) {
  return (
    <form className="expense-form" onSubmit={onSubmit}>
      <div className="form-grid">
        <label><span>Amount</span><input required inputMode="decimal"
          pattern="[0-9]+([.][0-9]{1,2})?" title="Enter amount like 500 or 500.50"
          placeholder="499.00" value={form.amount}
          onChange={(event) => onChange('amount', sanitizeAmount(event.target.value))} /></label>
        <CategoryDropdown label="Category" value={form.category}
          options={categoryOptions} placeholder="Select category"
          onChange={(category) => onChange('category', category)} />
        <label><span>Date</span><input required type="date" value={form.date}
          onChange={(event) => onChange('date', event.target.value)} /></label>
        <label><span>Description</span><input placeholder="Lunch with team"
          value={form.description}
          onChange={(event) => onChange('description', event.target.value)} /></label>
      </div>
      <button type="submit" disabled={isSaving}>{isSaving ? 'Saving...' : 'Add expense'}</button>
    </form>
  )
}
