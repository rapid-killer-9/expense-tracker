import type { Expense } from '../types'
import { formatDate } from '../utils/date'
import { formatCurrency } from '../utils/money'

type Props = {
  error: string
  expenses: Expense[]
  isLoading: boolean
}

export function ExpenseList({ error, expenses, isLoading }: Props) {
  if (error) return <p className="error-message">{error}</p>
  if (isLoading) return <p className="empty-state">Loading expenses...</p>
  if (expenses.length === 0) return <p className="empty-state">No expenses found.</p>

  return (
    <div className="expense-list">
      {expenses.map((expense) => (
        <article className="expense-row" key={expense.id}>
          <div>
            <strong>{expense.category}</strong>
            <p>{expense.description || 'No description'}</p>
          </div>
          <time dateTime={expense.date}>{formatDate(expense.date)}</time>
          <span>{formatCurrency(expense.amount)}</span>
        </article>
      ))}
    </div>
  )
}
