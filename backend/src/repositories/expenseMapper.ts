import { Expense, ExpenseRow } from "../models/expense";

export const toExpense = (row: ExpenseRow): Expense => ({
  id: row.id,
  amount: row.amount_paise / 100,
  amountPaise: row.amount_paise,
  category: row.category,
  description: row.description,
  date: row.date,
  createdAt: row.created_at,
});
