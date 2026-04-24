import { expensePath } from "./expensePath";
import { healthPath } from "./healthPath";
import { responses } from "./responses";
import { schemas } from "./schemas";

export const openApiDocument = {
  openapi: "3.0.3",
  info: {
    title: "Expense Tracker API",
    version: "1.0.0",
    description: "Small API for creating, listing, filtering, and totaling expenses.",
  },
  servers: [{ url: "http://localhost:3000" }],
  paths: {
    "/health": healthPath,
    "/expenses": expensePath,
  },
  components: {
    responses,
    schemas,
  },
};
