import { CreateExpenseInput } from "../models/expense";
import { ErrorResponse } from "../http/errors";
import { parseDate } from "../utils/date";
import { parseMoneyToPaise } from "../utils/money";
import { isRecord } from "../utils/records";

export const validateCreateExpense = (
  body: unknown,
): CreateExpenseInput | ErrorResponse => {
  if (!isRecord(body)) return { error: "Request body must be a JSON object" };

  const amountPaise = parseMoneyToPaise(body.amount);
  const category = typeof body.category === "string" ? body.category.trim() : "";
  const date = parseDate(body.date);

  if (amountPaise === undefined) {
    return { error: "amount must be a positive amount with up to 2 decimals" };
  }

  if (!category) return { error: "category is required" };
  if (!date) return { error: "date must be a valid date" };

  return {
    amountPaise,
    category,
    date,
    description: typeof body.description === "string" &&
      body.description.trim() !== "" ? body.description.trim() : null,
  };
};
