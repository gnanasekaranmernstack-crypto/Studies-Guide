import asyncHandler from '../utils/asyncHandler.js';
import Semester from '../models/Semester.js';
import QuestionBank from '../models/QuestionBank.js';
import Question from '../models/Question.js';

// @desc    Get dashboard stats
// @route   GET /api/dashboard/stats
// @access  Private
const getDashboardStats = asyncHandler(async (req, res) => {
  const totalSemesters = await Semester.countDocuments();
  
  // Total Subjects (Unique subject codes across all question banks)
  const totalSubjectsArr = await QuestionBank.distinct('subjectCode');
  const totalSubjects = totalSubjectsArr.length;

  const totalQuestionBanks = await QuestionBank.countDocuments();
  const totalQuestions = await Question.countDocuments();
  const totalBookmarked = await Question.countDocuments({ isBookMarked: true });
  
  // Questions Read (Reading count > 0)
  const totalQuestionsRead = await Question.countDocuments({ readingCount: { $gt: 0 } });
  
  const totalCameThisYear = await Question.countDocuments({ cameThisYear: true });

  // Charts Data
  
  // 1. Semester wise question count
  const semesterWiseData = await QuestionBank.aggregate([
    {
      $lookup: {
        from: 'questions',
        localField: '_id',
        foreignField: 'questionBankId',
        as: 'questions'
      }
    },
    {
      $lookup: {
        from: 'semesters',
        localField: 'semesterId',
        foreignField: '_id',
        as: 'semester'
      }
    },
    { $unwind: '$semester' },
    {
      $group: {
        _id: '$semester.name',
        count: { $sum: { $size: '$questions' } }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  // 2. Subject wise question count
  const subjectWiseData = await QuestionBank.aggregate([
    {
      $lookup: {
        from: 'questions',
        localField: '_id',
        foreignField: 'questionBankId',
        as: 'questions'
      }
    },
    {
      $group: {
        _id: '$subjectName',
        count: { $sum: { $size: '$questions' } }
      }
    },
    { $limit: 10 }
  ]);

  // 3. Question marks distribution
  const marksDistribution = await Question.aggregate([
    {
      $group: {
        _id: '$questionMarks',
        count: { $sum: 1 }
      }
    }
  ]);

  // 4. Questions came this year statistics (by semester or overall)
  const cameThisYearStats = await QuestionBank.aggregate([
    {
      $lookup: {
        from: 'questions',
        localField: '_id',
        foreignField: 'questionBankId',
        as: 'questions'
      }
    },
    { $unwind: '$questions' },
    { $match: { 'questions.cameThisYear': true } },
    {
      $group: {
        _id: '$examYear',
        count: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  res.json({
    stats: {
      totalSemesters,
      totalSubjects,
      totalQuestionBanks,
      totalQuestions,
      totalBookmarked,
      totalQuestionsRead,
      totalCameThisYear,
    },
    charts: {
      semesterWiseData,
      subjectWiseData,
      marksDistribution,
      cameThisYearStats,
    }
  });
});

export { getDashboardStats };
