import mongoose from 'mongoose';

const questionBankSchema = new mongoose.Schema(
  {
    semesterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Semester',
      required: true,
    },
    subjectName: {
      type: String,
      required: true,
    },
    subjectCode: {
      type: String,
      required: true,
    },
    examYear: {
      type: Number,
      required: true,
    },
    examMonth: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const QuestionBank = mongoose.model('QuestionBank', questionBankSchema);

export default QuestionBank;
