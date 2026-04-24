export type Expense = {
  id: string
  amount: number
  amountPaise: number
  category: string
  description: string | null
  date: string
  createdAt: string
}

export type ExpenseListResponse = {
  expenses: Expense[]
  totalAmountPaise: number
  totalAmount: number
}

export type ExpenseForm = {
  amount: string
  category: string
  description: string
  date: string
}

export type DateSort = 'date_desc' | 'date_asc'
