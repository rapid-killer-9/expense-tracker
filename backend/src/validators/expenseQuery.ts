import { Request } from "express";
import { ErrorResponse } from "../http/errors";
import { ExpenseListQuery } from "../models/expense";
import { parseDate } from "../utils/date";
import { firstQueryValue } from "../utils/query";

export const parseExpenseQuery = (
  req: Request,
): ExpenseListQuery | ErrorResponse => {
  const sort = firstQueryValue(req.query.sort);
  const date = firstQueryValue(req.query.date);

  if (sort !== undefined && sort !== "date_desc" && sort !== "date_asc") {
    return { error: "sort must be date_desc or date_asc when provided" };
  }

  const parsedDate = date === undefined ? undefined : parseDate(date);
  if (date !== undefined && parsedDate === undefined) {
    return { error: "date must be a valid date when provided" };
  }

  return {
    category: firstQueryValue(req.query.category),
    date: parsedDate,
    sort: sort ?? "date_desc",
  };
};
