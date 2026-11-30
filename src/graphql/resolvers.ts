import { GraphQLError } from "graphql";

import { postService } from "../services/post.service";

import { postInputSchema } from "../models/post.schema";

import { AppError } from "../utils/app-error";

import type { PostInput } from "../models/post.schema";

// Convert application errors into GraphQL errors
function handleGraphQLError(error: unknown): never {
  if (error instanceof AppError) {
    throw new GraphQLError(error.message, {
      extensions: {
        code:
          error.statusCode === 404
            ? "NOT_FOUND"
            : "BAD_USER_INPUT",

        http: {
          status: error.statusCode,
        },
      },
    });
  }

  throw error;
}

// Validate GraphQL input
function validatePostInput(input: PostInput): PostInput {
  const result = postInputSchema.safeParse(input);

  if (!result.success) {
    throw new GraphQLError(
      result.error.issues
        .map((issue) => issue.message)
        .join(", "),
      {
        extensions: {
          code: "BAD_USER_INPUT",
        },
      }
    );
  }

  return result.data;
}

export const resolvers = {

  // READ operations
  Query: {

    // Get all posts or search posts
    posts: (
      _parent: unknown,
      args: { search?: string | null }
    ) => {
      if (args.search?.trim()) {
        return postService.searchPosts(args.search.trim());
      }

      return postService.getAllPosts();
    },

    // Get post by ID
    post: (
      _parent: unknown,
      args: { id: string }
    ) => {
      try {
        return postService.getPostById(args.id);
      } catch (error) {
        return handleGraphQLError(error);
      }
    },
  },

  // WRITE operations
  Mutation: {

    // Update post
    updatePost: (
      _parent: unknown,
      args: {
        id: string;
        input: PostInput;
      }
    ) => {
      try {
        const input = validatePostInput(args.input);

        return postService.updatePost(
          args.id,
          input
        );
      } catch (error) {
        return handleGraphQLError(error);
      }
    },

    // Delete post
    deletePost: (
      _parent: unknown,
      args: { id: string }
    ) => {
      try {
        return postService.deletePost(args.id);
      } catch (error) {
        return handleGraphQLError(error);
      }
    },
  },
};