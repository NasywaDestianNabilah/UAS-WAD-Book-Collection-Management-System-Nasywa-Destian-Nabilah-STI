import express from 'express';
import { 
  getAllBooks, 
  getBookById, 
  searchBooks,
  createBook, 
  updateBook, 
  deleteBook 
} from '../controllers/bookController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Public routes (no JWT required)
router.get('/', getAllBooks);
router.get('/search', searchBooks);
router.get('/:id', getBookById);

// Protected routes (JWT required - Admin only)
router.post('/', authenticate, createBook);
router.put('/:id', authenticate, updateBook);
router.delete('/:id', authenticate, deleteBook);

export default router;