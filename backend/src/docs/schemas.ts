export const schemas = {
  HealthResponse: {
    type: "object", required: ["ok"], properties: { ok: { type: "boolean" } },
  },
  CreateExpenseRequest: {
    type: "object", required: ["amount", "category", "date"],
    properties: {
      amount: { oneOf: [{ type: "number", exclusiveMinimum: 0 },
        { type: "string", pattern: "^\\d+(\\.\\d{1,2})?$" }] },
      category: { type: "string" },
      description: { type: "string", nullable: true },
      date: { type: "string", format: "date" },
    },
  },
  Expense: {
    type: "object",
    required: ["id", "amount", "amountPaise", "category", "date", "createdAt"],
    properties: {
      id: { type: "string", format: "uuid" },
      amount: { type: "number" },
      amountPaise: { type: "integer" },
      category: { type: "string" },
      description: { type: "string", nullable: true },
      date: { type: "string", format: "date-time" },
      createdAt: { type: "string", format: "date-time" },
    },
  },
  ExpenseListResponse: {
    type: "object", required: ["expenses", "totalAmountPaise", "totalAmount"],
    properties: {
      expenses: { type: "array", items: { $ref: "#/components/schemas/Expense" } },
      totalAmountPaise: { type: "integer" },
      totalAmount: { type: "number" },
    },
  },
  ErrorResponse: {
    type: "object", required: ["error"], properties: { error: { type: "string" } },
  },
};
