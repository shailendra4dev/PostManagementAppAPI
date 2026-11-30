import { postRepository } from "../repositories/post.repository";

import type { Post } from "../models/post.model";

import { AppError } from "../utils/app-error";

export const postService = {

  // Retrieve all posts
  getAllPosts(): Post[] {
    return postRepository.findAll();
  },

  // Retrieve post by ID
  getPostById(id: string): Post {
    const post = postRepository.findById(id);

    if (!post) {
      throw new AppError("Post not found", 404);
    }

    return post;
  },

  // Search posts
  searchPosts(searchText: string): Post[] {
    return postRepository.search(searchText);
  },

  // Create post
  createPost(data: Omit<Post, "id">): Post {
    return postRepository.create(data);
  },

  // Update post
  updatePost(
    id: string,
    data: Omit<Post, "id">
  ): Post {
    const post = postRepository.update(id, data);

    if (!post) {
      throw new AppError("Post not found", 404);
    }

    return post;
  },

  // Delete post
  deletePost(id: string): boolean {
    const deleted = postRepository.delete(id);

    if (!deleted) {
      throw new AppError("Post not found", 404);
    }

    return true;
  }
};