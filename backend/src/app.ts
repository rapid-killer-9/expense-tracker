import cors from "cors";
import express, { ErrorRequestHandler, Request, Response } from "express";
import { AppDatabase } from "./db";
import { openApiDocument } from "./docs/openapi";
import { swaggerHtml } from "./docs/swaggerHtml";
import { createExpenseRouter } from "./routes/expense";

const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: "Internal server error" });
};

export const createApp = (db: AppDatabase) => {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(createExpenseRouter(db));

  app.get("/health", (_req: Request, res: Response) => res.json({ ok: true }));
  app.get("/openapi.json", (_req: Request, res: Response) => res.json(openApiDocument));
  app.get("/docs", (_req: Request, res: Response) => res.type("html").send(swaggerHtml));

  app.use(errorHandler);
  return app;
};
