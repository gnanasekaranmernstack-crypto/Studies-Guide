import asyncHandler from '../utils/asyncHandler.js';
import Semester from '../models/Semester.js';

// @desc    Get all semesters
// @route   GET /api/semesters
// @access  Private
const getSemesters = asyncHandler(async (req, res) => {
  const semesters = await Semester.find({}).sort({ number: 1 });
  res.json(semesters);
});

// @desc    Create a semester
// @route   POST /api/semesters
// @access  Private
const createSemester = asyncHandler(async (req, res) => {
  const { name, number } = req.body;

  const semesterExists = await Semester.findOne({ $or: [{ name }, { number }] });

  if (semesterExists) {
    res.status(400).json({ message: 'Semester already exists' });
    return;
  }

  const semester = await Semester.create({ name, number });
  res.status(201).json(semester);
});

// @desc    Update a semester
// @route   PUT /api/semesters/:id
// @access  Private
const updateSemester = asyncHandler(async (req, res) => {
  const semester = await Semester.findById(req.params.id);

  if (semester) {
    semester.name = req.body.name || semester.name;
    semester.number = req.body.number || semester.number;

    const updatedSemester = await semester.save();
    res.json(updatedSemester);
  } else {
    res.status(404).json({ message: 'Semester not found' });
  }
});

// @desc    Delete a semester
// @route   DELETE /api/semesters/:id
// @access  Private
const deleteSemester = asyncHandler(async (req, res) => {
  const semester = await Semester.findById(req.params.id);

  if (semester) {
    await semester.deleteOne();
    res.json({ message: 'Semester removed' });
  } else {
    res.status(404).json({ message: 'Semester not found' });
  }
});

export { getSemesters, createSemester, updateSemester, deleteSemester };
