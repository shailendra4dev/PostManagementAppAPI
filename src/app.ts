import express from "express";

import cors from "cors";

import { ApolloServer } from "@apollo/server";

import { expressMiddleware } from "@as-integrations/express5";

import postRoutes from "./rest/post.routes";

import { typeDefs } from "./graphql/schema";

import { resolvers } from "./graphql/resolvers";

import { errorMiddleware } from "./middleware/error.middleware";

import { env } from "./config/env";

export async function createApp() {

  const app = express();

  // CORS configuration
  app.use(
    cors({
      origin: env.FRONTEND_URL,
    })
  );

  // Parse incoming JSON requests
  app.use(express.json());

  // Health check endpoint
  app.get("/health", (_req, res) => {
    res.status(200).json({
      success: true,
      message: "Backend is running",
    });
  });

  // REST API routes
  app.use("/api/posts", postRoutes);

  // Create Apollo Server
  const apolloServer = new ApolloServer({
    typeDefs,
    resolvers,
  });

  // Start Apollo Server
  await apolloServer.start();

  // GraphQL endpoint
  app.use(
    env.GRAPHQL_PATH,
    expressMiddleware(apolloServer)
  );

  // Centralized error middleware
  app.use(errorMiddleware);

  return app;
}