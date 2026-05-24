import http from "node:http";
import { Server } from "socket.io";
import { createApp } from "./app.js";
import { connectDb } from "./config/db.js";
import { env } from "./config/env.js";
import { registerSocketServer } from "./config/socket.js";

async function bootstrap() {
  await connectDb();

  const app = createApp();
  const httpServer = http.createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: env.clientUrl,
      credentials: true
    }
  });

  registerSocketServer(io);

  httpServer.listen(env.port, () => {
    console.log(`Agentflow API listening on http://localhost:${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error("Failed to start Agentflow API", error);
  process.exit(1);
});
