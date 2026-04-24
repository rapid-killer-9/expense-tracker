import { randomUUID } from "crypto";
import { AppDatabase } from "../db";
import { CreateExpenseInput, Expense, ExpenseListQuery, ExpenseRow } from "../models/expense";
import { toExpense } from "./expenseMapper";
import { findExpenseByKey, insertExpense, selectExpenses } from "./expensePersistence";

export const expenseRepository = (db: AppDatabase) => ({
  findByIdempotencyKey(idempotencyKey: string): Expense | undefined {
    const row = findExpenseByKey(db, idempotencyKey);
    return row ? toExpense(row) : undefined;
  },

  create(input: CreateExpenseInput, idempotencyKey: string): Expense {
    const expense: ExpenseRow = {
      id: randomUUID(),
      amount_paise: input.amountPaise,
      category: input.category,
      description: input.description,
      date: input.date,
      created_at: new Date().toISOString(),
      idempotency_key: idempotencyKey,
    };

    insertExpense(db, expense);
    return toExpense(expense);
  },

  list(query: ExpenseListQuery) {
    const rows = selectExpenses(db, query);
    const expenses = rows.map(toExpense);
    const totalAmountPaise = expenses.reduce((sum, item) => sum + item.amountPaise, 0);
    return { expenses, totalAmountPaise, totalAmount: totalAmountPaise / 100 };
  },
});
