import { AppDatabase } from "../db";
import { ExpenseListQuery, ExpenseRow } from "../models/expense";
import { listQueryParts } from "./expenseQueries";

export const findExpenseByKey = (
  db: AppDatabase,
  idempotencyKey: string,
) => db.prepare("SELECT * FROM expenses WHERE idempotency_key = ?")
  .get(idempotencyKey) as ExpenseRow | undefined;

export const insertExpense = (db: AppDatabase, expense: ExpenseRow) => {
  db.prepare(`
    INSERT INTO expenses (
      id, amount_paise, category, description, date, created_at, idempotency_key
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    expense.id, expense.amount_paise, expense.category,
    expense.description, expense.date, expense.created_at,
    expense.idempotency_key,
  );
};

export const selectExpenses = (db: AppDatabase, query: ExpenseListQuery) => {
  const { params, sortDirection, where } = listQueryParts(query);
  return db.prepare(`
    SELECT * FROM expenses ${where}
    ORDER BY date ${sortDirection}, created_at ${sortDirection}
  `).all(...params) as ExpenseRow[];
};
