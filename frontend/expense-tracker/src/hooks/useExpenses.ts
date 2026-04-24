import { useEffect, useState } from 'react'
import { listExpenses } from '../api/expenses'
import type { DateSort, ExpenseListResponse } from '../types'

const initialData: ExpenseListResponse = {
  expenses: [],
  totalAmount: 0,
  totalAmountPaise: 0,
}

export const useExpenses = (
  category: string,
  date: string,
  sort: DateSort,
) => {
  const [data, setData] = useState(initialData)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    setError('')
    setData(await listExpenses({ category, date, sort }))
  }

  useEffect(() => {
    setIsLoading(true)
    load()
      .catch((reason: unknown) => {
        setError(reason instanceof Error ? reason.message : 'Unable to load expenses')
      })
      .finally(() => setIsLoading(false))
  }, [category, date, sort])

  return { data, error, isLoading, load, setError }
}
