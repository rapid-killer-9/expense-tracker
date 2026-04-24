import { createServer } from "http";
import { createApp } from "./app";
import { config } from "./config";
import { createDatabase } from "./db";
import { registerServerEvents } from "./serverLifecycle";

const db = createDatabase();
const app = createApp(db);
const server = createServer(app);

registerServerEvents(server, db, config.port);

server.listen(config.port, config.host, () => {
  console.log(`Server ready at http://localhost:${config.port}`);
  console.log(`API docs at http://localhost:${config.port}/docs`);
});
