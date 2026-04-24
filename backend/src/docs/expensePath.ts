const json = (schema: object) => ({ content: { "application/json": { schema } } });

export const expensePath = {
  get: {
    summary: "List expenses",
    parameters: [
      { name: "category", in: "query", schema: { type: "string" } },
      { name: "date", in: "query", schema: { type: "string", format: "date" } },
      {
        name: "sort", in: "query",
        schema: { type: "string", enum: ["date_desc", "date_asc"], default: "date_desc" },
      },
    ],
    responses: {
      "200": {
        description: "Expenses and total for the current filter.",
        ...json({ $ref: "#/components/schemas/ExpenseListResponse" }),
      },
      "400": { $ref: "#/components/responses/BadRequest" },
    },
  },
  post: {
    summary: "Create an expense",
    parameters: [
      { name: "Idempotency-Key", in: "header", required: true, schema: { type: "string" } },
    ],
    requestBody: {
      required: true,
      ...json({ $ref: "#/components/schemas/CreateExpenseRequest" }),
    },
    responses: {
      "201": { description: "Expense created.", ...json({ $ref: "#/components/schemas/Expense" }) },
      "200": { description: "Existing expense returned.", ...json({ $ref: "#/components/schemas/Expense" }) },
      "400": { $ref: "#/components/responses/BadRequest" },
    },
  },
};
