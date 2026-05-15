import asyncHandler from '../utils/asyncHandler.js';
import Admin from '../models/Admin.js';
import jwt from 'jsonwebtoken';

// @desc    Auth admin & get token
// @route   POST /api/admin/login
// @access  Public
const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email });

  if (admin && (await admin.matchPassword(password))) {
    res.json({
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      token: jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
      }),
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
});

// @desc    Reset admin password
// @route   POST /api/admin/reset-password
// @access  Public
const resetPassword = asyncHandler(async (req, res) => {
  const { email, newPassword, confirmPassword } = req.body;

  if (newPassword !== confirmPassword) {
    res.status(400).json({ message: 'Passwords do not match' });
    return;
  }

  const admin = await Admin.findOne({ email });

  if (admin) {
    admin.password = newPassword;
    await admin.save();
    res.json({ message: 'Password updated successfully' });
  } else {
    res.status(404).json({ message: 'Admin with this email not found' });
  }
});

// @desc    Get admin profile
// @route   GET /api/admin/profile
// @access  Private
const getAdminProfile = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.admin._id);

  if (admin) {
    res.json(admin);
  } else {
    res.status(404).json({ message: 'Admin not found' });
  }
});

// @desc    Update admin profile
// @route   PUT /api/admin/profile
// @access  Private
const updateAdminProfile = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.admin._id);

  if (admin) {
    admin.name = req.body.name || admin.name;
    admin.email = req.body.email || admin.email;
    admin.registerNumber = req.body.registerNumber || admin.registerNumber;
    admin.entryType = req.body.entryType || admin.entryType;
    admin.department = req.body.department || admin.department;
    admin.batchYears = req.body.batchYears || admin.batchYears;
    admin.degree = req.body.degree || admin.degree;
    admin.branch = req.body.branch || admin.branch;
    admin.university = req.body.university || admin.university;
    admin.regulation = req.body.regulation || admin.regulation;
    admin.institutionName = req.body.institutionName || admin.institutionName;
    admin.collegeCode = req.body.collegeCode || admin.collegeCode;
    admin.collegeAddress = req.body.collegeAddress || admin.collegeAddress;
    admin.mobileNumber = req.body.mobileNumber || admin.mobileNumber;
    admin.permanentAddress = req.body.permanentAddress || admin.permanentAddress;

    if (req.body.password) {
      admin.password = req.body.password;
    }

    const updatedAdmin = await admin.save();
    res.json(updatedAdmin);
  } else {
    res.status(404).json({ message: 'Admin not found' });
  }
});

export { loginAdmin, resetPassword, getAdminProfile, updateAdminProfile };
