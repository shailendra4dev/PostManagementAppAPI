import type {
  Request,
  Response,
  NextFunction,
} from "express";

import { postService } from "../services/post.service";

import { postInputSchema } from "../models/post.schema";

import { AppError } from "../utils/app-error";

export const postController = {

  // GET /api/posts
  getAllPosts(
    _req: Request,
    res: Response
  ) {
    const posts = postService.getAllPosts();

    res.status(200).json({
      success: true,
      data: posts,
    });
  },

  // GET /api/posts/:id
  getPostById(
    req: Request,
    res: Response
  ) {
    const post = postService.getPostById(
      String(req.params.id)
    );

    res.status(200).json({
      success: true,
      data: post,
    });
  },

  // POST /api/posts
  createPost(
    req: Request,
    res: Response
  ) {
    const result = postInputSchema.safeParse(req.body);

    if (!result.success) {
      throw new AppError(
        result.error.issues
          .map((issue) => issue.message)
          .join(", "),
        400
      );
    }

    const post = postService.createPost(result.data);

    res.status(201).json({
      success: true,
      message: "Post created successfully",
      data: post,
    });
  },
};