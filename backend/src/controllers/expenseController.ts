import { Request, Response } from "express";
import { AppDatabase } from "../db";
import { ErrorResponse, isErrorResponse } from "../http/errors";
import { Expense, ExpenseListResponse } from "../models/expense";
import { expenseRepository } from "../repositories/expenseRepository";
import { validateCreateExpense } from "../validators/createExpense";
import { parseExpenseQuery } from "../validators/expenseQuery";

export const expenseController = (db: AppDatabase) => {
  const repository = expenseRepository(db);

  return {
    create(req: Request, res: Response<Expense | ErrorResponse>) {
      const key = req.header("Idempotency-Key")?.trim();
      if (!key) return res.status(400).json({ error: "Idempotency-Key header is required" });

      const existing = repository.findByIdempotencyKey(key);
      if (existing) return res.status(200).json(existing);

      const input = validateCreateExpense(req.body);
      if (isErrorResponse(input)) return res.status(400).json(input);

      try {
        return res.status(201).json(repository.create(input, key));
      } catch (error) {
        const retried = repository.findByIdempotencyKey(key);
        if (retried) return res.status(200).json(retried);
        throw error;
      }
    },

    list(req: Request, res: Response<ExpenseListResponse | ErrorResponse>) {
      const query = parseExpenseQuery(req);
      if (isErrorResponse(query)) return res.status(400).json(query);
      return res.json(repository.list(query));
    },
  };
};
