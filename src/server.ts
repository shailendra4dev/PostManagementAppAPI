import { createApp } from "./app";

import { env } from "./config/env";

async function startServer() {
  try {

    const app = await createApp();

    const server = app.listen(env.PORT, () => {
      console.log(
        `REST API running at http://localhost:${env.PORT}/api/posts`
      );

      console.log(
        `GraphQL running at http://localhost:${env.PORT}${env.GRAPHQL_PATH}`
      );

      console.log(
        `Health check running at http://localhost:${env.PORT}/health`
      );
    });

    // Graceful shutdown
    const shutdown = () => {
      console.log("Shutting down server...");

      server.close(() => {
        console.log("Server closed successfully");
        process.exit(0);
      });
    };

    process.on("SIGINT", shutdown);

    process.on("SIGTERM", shutdown);

  } catch (error) {
    console.error("Failed to start server:", error);

    process.exit(1);
  }
}

startServer();