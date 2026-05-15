import mongoose from 'mongoose';

const semesterSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    number: {
      type: Number,
      required: true,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

const Semester = mongoose.model('Semester', semesterSchema);

export default Semester;
