import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const adminSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    registerNumber: { type: String, default: '2022CS001' },
    entryType: { type: String, default: 'First Year' },
    department: { type: String, default: 'Computer Science' },
    batchYears: { type: String, default: '2022 - 2026' },
    degree: { type: String, default: 'Not Specified' },
    branch: { type: String, default: 'Not Specified' },
    university: { type: String, default: 'Not Specified' },
    regulation: { type: String, default: 'Not Specified' },
    institutionName: { type: String, default: 'Gnanastack Institute of Technology' },
    collegeCode: { type: String, default: 'GIT001' },
    collegeAddress: { type: String, default: '123 Tech Park, Innovation City' },
    mobileNumber: { type: String, default: '+91 9876543210' },
    permanentAddress: { type: String, default: '456 Garden Street, Peace Avenue' },
  },
  {
    timestamps: true,
  }
);

adminSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

adminSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

const Admin = mongoose.model('Admin', adminSchema);

export default Admin;
