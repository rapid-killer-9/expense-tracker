import Database from "better-sqlite3";

export const createDatabase = (
  filename = process.env.DATABASE_PATH ?? "expenses.db",
) => {
  const db = new Database(filename);

  db.pragma("journal_mode = WAL");
  db.exec(`
    CREATE TABLE IF NOT EXISTS expenses (
      id TEXT PRIMARY KEY,
      amount_paise INTEGER NOT NULL CHECK (amount_paise > 0),
      category TEXT NOT NULL,
      description TEXT,
      date TEXT NOT NULL,
      created_at TEXT NOT NULL,
      idempotency_key TEXT NOT NULL UNIQUE
    );

    CREATE INDEX IF NOT EXISTS idx_expenses_category ON expenses(category);
    CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(date DESC);
  `);

  return db;
};

export type AppDatabase = ReturnType<typeof createDatabase>;
