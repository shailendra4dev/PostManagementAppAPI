import { randomUUID } from "node:crypto";

import type { Post } from "../models/post.model";

// Temporary in-memory storage
let posts: Post[] = [
  {
    id: "1",
    userId: 1,
    title: "Introduction to React",
    body: "React is a JavaScript library used to build user interfaces."
  },
  {
    id: "2",
    userId: 1,
    title: "Understanding TypeScript",
    body: "TypeScript adds static typing to JavaScript."
  },
  {
    id: "3",
    userId: 2,
    title: "Redux Toolkit Fundamentals",
    body: "Redux Toolkit simplifies global state management."
  },
  {
    id: "4",
    userId: 2,
    title: "Introduction to GraphQL",
    body: "GraphQL allows clients to request specific data."
  },
  {
    id: "5",
    userId: 3,
    title: "Node.js Fundamentals",
    body: "Node.js allows JavaScript to run outside the browser."
  }
];

export const postRepository = {

  // Retrieve all posts
  findAll(): Post[] {
    return [...posts];
  },

  // Retrieve post by ID
  findById(id: string): Post | undefined {
    return posts.find((post) => post.id === id);
  },

  // Search posts
  search(searchText: string): Post[] {
    const search = searchText.toLowerCase();

    return posts.filter((post) =>
      post.title.toLowerCase().includes(search) ||
      post.body.toLowerCase().includes(search)
    );
  },

  // Create post
  create(data: Omit<Post, "id">): Post {
    const newPost: Post = {
      id: randomUUID(),
      ...data
    };

    posts.push(newPost);

    return newPost;
  },

  // Update post
  update(
    id: string,
    data: Omit<Post, "id">
  ): Post | undefined {
    const index = posts.findIndex(
      (post) => post.id === id
    );

    if (index === -1) {
      return undefined;
    }

    const updatedPost: Post = {
      id,
      ...data
    };

    posts[index] = updatedPost;

    return updatedPost;
  },

  // Delete post
  delete(id: string): boolean {
    const index = posts.findIndex(
      (post) => post.id === id
    );

    if (index === -1) {
      return false;
    }

    posts.splice(index, 1);

    return true;
  }
};