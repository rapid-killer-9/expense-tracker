export type ExpenseRow = {
  id: string;
  amount_paise: number;
  category: string;
  description: string | null;
  date: string;
  created_at: string;
  idempotency_key: string;
};

export type Expense = {
  id: string;
  amount: number;
  amountPaise: number;
  category: string;
  description: string | null;
  date: string;
  createdAt: string;
};

export type CreateExpenseInput = {
  amountPaise: number;
  category: string;
  description: string | null;
  date: string;
};

export type ExpenseListQuery = {
  category?: string;
  date?: string;
  sort: "date_desc" | "date_asc";
};

export type ExpenseListResponse = {
  expenses: Expense[];
  totalAmountPaise: number;
  totalAmount: number;
};
