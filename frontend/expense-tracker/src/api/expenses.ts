import { apiBaseUrl } from '../constants'
import type { DateSort, ExpenseForm, ExpenseListResponse } from '../types'

type ListParams = {
  category: string
  date: string
  sort: DateSort
}

const parseJson = async (response: Response) => {
  const payload = await response.json()
  if (!response.ok) throw new Error(payload.error ?? 'Request failed')
  return payload
}

export const listExpenses = async ({
  category,
  date,
  sort,
}: ListParams): Promise<ExpenseListResponse> => {
  const params = new URLSearchParams({ sort })
  if (category.trim()) params.set('category', category.trim())
  if (date) params.set('date', date)

  const response = await fetch(`${apiBaseUrl}/expenses?${params.toString()}`)
  return parseJson(response)
}

export const createExpense = async (form: ExpenseForm) => {
  const response = await fetch(`${apiBaseUrl}/expenses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Idempotency-Key': crypto.randomUUID() },
    body: JSON.stringify(form),
  })
  return parseJson(response)
}
