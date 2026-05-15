import asyncHandler from '../utils/asyncHandler.js';
import Question from '../models/Question.js';

// @desc    Get questions by Question Bank ID
// @route   GET /api/questions/:questionBankId
// @access  Private
const getQuestions = asyncHandler(async (req, res) => {
  const questions = await Question.find({
    questionBankId: req.params.questionBankId,
  }).sort({ questionNumber: 1, questionSubNumber: 1 });
  res.json(questions);
});

// @desc    Create a question
// @route   POST /api/questions
// @access  Private
const createQuestion = asyncHandler(async (req, res) => {
  const {
    questionBankId,
    questionNumber,
    questionSubNumber,
    fullQuestion,
    bookPageNumber,
    questionMarks,
  } = req.body;

  const question = await Question.create({
    questionBankId,
    questionNumber,
    questionSubNumber,
    fullQuestion,
    bookPageNumber,
    questionMarks,
  });

  res.status(201).json(question);
});

// @desc    Update a question
// @route   PUT /api/questions/:id
// @access  Private
const updateQuestion = asyncHandler(async (req, res) => {
  const question = await Question.findById(req.params.id);

  if (question) {
    question.questionNumber = req.body.questionNumber || question.questionNumber;
    question.questionSubNumber =
      req.body.questionSubNumber !== undefined
        ? req.body.questionSubNumber
        : question.questionSubNumber;
    question.fullQuestion = req.body.fullQuestion || question.fullQuestion;
    question.bookPageNumber =
      req.body.bookPageNumber || question.bookPageNumber;
    question.questionMarks = req.body.questionMarks || question.questionMarks;

    const updatedQuestion = await question.save();
    res.json(updatedQuestion);
  } else {
    res.status(404).json({ message: 'Question not found' });
  }
});

// @desc    Toggle Bookmark
// @route   PATCH /api/questions/:id/bookmark
// @access  Private
const toggleBookmark = asyncHandler(async (req, res) => {
  const question = await Question.findById(req.params.id);

  if (question) {
    question.isBookMarked = !question.isBookMarked;
    await question.save();
    res.json(question);
  } else {
    res.status(404).json({ message: 'Question not found' });
  }
});

// @desc    Update Reading Count
// @route   PATCH /api/questions/:id/reading-count
// @access  Private
const updateReadingCount = asyncHandler(async (req, res) => {
  const { action } = req.body; // 'increment' or 'decrement'
  const question = await Question.findById(req.params.id);

  if (question) {
    if (action === 'increment') {
      question.readingCount += 1;
    } else if (action === 'decrement' && question.readingCount > 0) {
      question.readingCount -= 1;
    }
    await question.save();
    res.json(question);
  } else {
    res.status(404).json({ message: 'Question not found' });
  }
});

// @desc    Toggle Came This Year
// @route   PATCH /api/questions/:id/came-this-year
// @access  Private
const toggleCameThisYear = asyncHandler(async (req, res) => {
  const question = await Question.findById(req.params.id);

  if (question) {
    question.cameThisYear = !question.cameThisYear;
    await question.save();
    res.json(question);
  } else {
    res.status(404).json({ message: 'Question not found' });
  }
});

// @desc    Delete a question
// @route   DELETE /api/questions/:id
// @access  Private
const deleteQuestion = asyncHandler(async (req, res) => {
  const question = await Question.findById(req.params.id);

  if (question) {
    await question.deleteOne();
    res.json({ message: 'Question removed' });
  } else {
    res.status(404).json({ message: 'Question not found' });
  }
});

export {
  getQuestions,
  createQuestion,
  updateQuestion,
  deleteQuestion,
  toggleBookmark,
  updateReadingCount,
  toggleCameThisYear,
};
