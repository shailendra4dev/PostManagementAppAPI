import { Router } from "express";

import { postController } from "./post.controller";

const router = Router();

// GET all posts
router.get("/", postController.getAllPosts);

// GET post by ID
router.get("/:id", postController.getPostById);

// CREATE post
router.post("/", postController.createPost);

export default router;