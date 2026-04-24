import { ExpenseListQuery } from "../models/expense";
import { nextUtcDay } from "../utils/date";

export const listQueryParts = (query: ExpenseListQuery) => {
  const filters: string[] = [];
  const params: unknown[] = [];

  if (query.category) {
    filters.push("category = ?");
    params.push(query.category);
  }

  if (query.date) {
    filters.push("date >= ? AND date < ?");
    params.push(query.date, nextUtcDay(query.date));
  }

  return {
    params,
    sortDirection: query.sort === "date_asc" ? "ASC" : "DESC",
    where: filters.length > 0 ? `WHERE ${filters.join(" AND ")}` : "",
  };
};
