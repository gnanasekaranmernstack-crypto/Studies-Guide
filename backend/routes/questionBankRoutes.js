import express from 'express';
import {
  getQuestionBanks,
  createQuestionBank,
  updateQuestionBank,
  deleteQuestionBank,
} from '../controllers/questionBankController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router
  .route('/')
  .get(protect, getQuestionBanks)
  .post(protect, createQuestionBank);
router
  .route('/:id')
  .put(protect, updateQuestionBank)
  .delete(protect, deleteQuestionBank);

export default router;
