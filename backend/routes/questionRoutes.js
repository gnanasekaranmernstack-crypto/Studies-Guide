import express from 'express';
import {
  getQuestions,
  createQuestion,
  updateQuestion,
  deleteQuestion,
  toggleBookmark,
  updateReadingCount,
  toggleCameThisYear,
} from '../controllers/questionController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, createQuestion);
router.route('/:questionBankId').get(protect, getQuestions);
router
  .route('/:id')
  .put(protect, updateQuestion)
  .delete(protect, deleteQuestion);

router.patch('/:id/bookmark', protect, toggleBookmark);
router.patch('/:id/reading-count', protect, updateReadingCount);
router.patch('/:id/came-this-year', protect, toggleCameThisYear);

export default router;
