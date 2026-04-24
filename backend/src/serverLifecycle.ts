import { Server } from "http";
import { AppDatabase } from "./db";

export const registerServerEvents = (
  server: Server,
  db: AppDatabase,
  port: number,
) => {
  server.on("error", (error) => {
    if ((error as NodeJS.ErrnoException).code === "EADDRINUSE") {
      console.error(`Port ${port} is already in use. Try PORT=${port + 1} npm run dev.`);
    } else {
      console.error("Failed to start server:", error);
    }

    db.close();
    process.exit(1);
  });

  const shutdown = () => server.close(() => {
    db.close();
    process.exit(0);
  });

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
};
