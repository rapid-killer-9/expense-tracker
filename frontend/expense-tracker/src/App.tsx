import { useState } from 'react'
import './App.css'
import { AppHeader } from './components/AppHeader'
import { ExpenseForm } from './components/ExpenseForm'
import { ExpenseList } from './components/ExpenseList'
import { FilterBar } from './components/FilterBar'
import { useExpenseForm } from './hooks/useExpenseForm'
import { useExpenses } from './hooks/useExpenses'
import type { DateSort } from './types'

function App() {
  const [category, setCategory] = useState('')
  const [date, setDate] = useState('')
  const [sort, setSort] = useState<DateSort>('date_desc')
  const expenses = useExpenses(category, date, sort)
  const form = useExpenseForm(expenses.load, expenses.setError)

  return (
    <main className="app-shell">
      <AppHeader total={expenses.data.totalAmount} />
      <section className="workspace">
        <ExpenseForm form={form.form} isSaving={form.isSaving}
          onChange={form.updateForm} onSubmit={form.submitExpense} />
        <section className="expense-section" aria-label="Expense list">
          <FilterBar category={category} count={expenses.data.expenses.length}
            date={date} sort={sort} onCategoryChange={setCategory}
            onDateChange={setDate} onSortChange={setSort} />
          <ExpenseList error={expenses.error} expenses={expenses.data.expenses}
            isLoading={expenses.isLoading} />
        </section>
      </section>
    </main>
  )
}

export default App
