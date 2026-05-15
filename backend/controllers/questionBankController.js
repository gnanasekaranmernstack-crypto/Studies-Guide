import asyncHandler from '../utils/asyncHandler.js';
import QuestionBank from '../models/QuestionBank.js';

// @desc    Get all question banks
// @route   GET /api/question-banks
// @access  Private
const getQuestionBanks = asyncHandler(async (req, res) => {
  const { semesterId, subjectName, subjectCode, examYear, examMonth } = req.query;
  const query = {};

  if (semesterId) query.semesterId = semesterId;
  if (subjectName) query.subjectName = { $regex: subjectName, $options: 'i' };
  if (subjectCode) query.subjectCode = { $regex: subjectCode, $options: 'i' };
  if (examYear) query.examYear = examYear;
  if (examMonth) query.examMonth = examMonth;

  const questionBanks = await QuestionBank.find(query)
    .populate('semesterId', 'name')
    .sort({ createdAt: -1 });
  res.json(questionBanks);
});

// @desc    Create a question bank
// @route   POST /api/question-banks
// @access  Private
const createQuestionBank = asyncHandler(async (req, res) => {
  const { semesterId, subjectName, subjectCode, examYear, examMonth } = req.body;

  const questionBank = await QuestionBank.create({
    semesterId,
    subjectName,
    subjectCode,
    examYear,
    examMonth,
  });

  res.status(201).json(questionBank);
});

// @desc    Update a question bank
// @route   PUT /api/question-banks/:id
// @access  Private
const updateQuestionBank = asyncHandler(async (req, res) => {
  const qb = await QuestionBank.findById(req.params.id);

  if (qb) {
    qb.semesterId = req.body.semesterId || qb.semesterId;
    qb.subjectName = req.body.subjectName || qb.subjectName;
    qb.subjectCode = req.body.subjectCode || qb.subjectCode;
    qb.examYear = req.body.examYear || qb.examYear;
    qb.examMonth = req.body.examMonth || qb.examMonth;

    const updatedQB = await qb.save();
    res.json(updatedQB);
  } else {
    res.status(404).json({ message: 'Question Bank not found' });
  }
});

// @desc    Delete a question bank
// @route   DELETE /api/question-banks/:id
// @access  Private
const deleteQuestionBank = asyncHandler(async (req, res) => {
  const qb = await QuestionBank.findById(req.params.id);

  if (qb) {
    await qb.deleteOne();
    res.json({ message: 'Question Bank removed' });
  } else {
    res.status(404).json({ message: 'Question Bank not found' });
  }
});

export {
  getQuestionBanks,
  createQuestionBank,
  updateQuestionBank,
  deleteQuestionBank,
};
