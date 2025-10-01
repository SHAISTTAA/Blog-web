import express from 'express';
import {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  addComment,
  likePost,
} from '../controllers/postController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

// Public routes
router.get('/', getPosts);
router.get('/:id', getPostById);

// Protected routes
router.post('/', protect, createPost);
router.route('/:id')
  .put(protect, updatePost)
  .delete(protect, deletePost);
router.post('/:id/comments', protect, addComment);
router.put('/:id/like', protect, likePost);

export default router;