import { Router } from "express";
import { AppDatabase } from "../db";
import { expenseController } from "../controllers/expenseController";

export const createExpenseRouter = (db: AppDatabase): Router => {
  const router = Router();
  const controller = expenseController(db);

  router.post("/expenses", controller.create);
  router.get("/expenses", controller.list);

  return router;
};
