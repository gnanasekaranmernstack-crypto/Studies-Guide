import express from 'express';
import {
  getSemesters,
  createSemester,
  updateSemester,
  deleteSemester,
} from '../controllers/semesterController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, getSemesters).post(protect, createSemester);
router
  .route('/:id')
  .put(protect, updateSemester)
  .delete(protect, deleteSemester);

export default router;
