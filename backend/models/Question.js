import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema(
  {
    questionBankId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'QuestionBank',
      required: true,
    },
    questionNumber: {
      type: Number,
      required: true,
    },
    questionSubNumber: {
      type: String,
      default: '',
    },
    fullQuestion: {
      type: String,
      required: true,
    },
    bookPageNumber: {
      type: Number,
      required: true,
    },
    questionMarks: {
      type: String,
      required: true,
      enum: ['2 Marks', '5 Marks', '10 Marks', '13 Marks', '15 Marks', '16 Marks'],
    },
    isBookMarked: {
      type: Boolean,
      default: false,
    },
    readingCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    cameThisYear: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Question = mongoose.model('Question', questionSchema);

export default Question;
