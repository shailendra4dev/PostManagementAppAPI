import { z } from "zod";

// Schema for creating or updating a post
export const postInputSchema = z.object({
  userId: z
    .number()
    .int("User ID must be an integer")
    .positive("User ID must be greater than zero"),

  title: z
    .string()
    .trim()
    .min(5, "Title must contain at least 5 characters")
    .max(100, "Title cannot exceed 100 characters"),

  body: z
    .string()
    .trim()
    .min(10, "Body must contain at least 10 characters")
    .max(500, "Body cannot exceed 500 characters"),
});

export type PostInput = z.infer<typeof postInputSchema>;