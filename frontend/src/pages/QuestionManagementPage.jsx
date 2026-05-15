import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import toast from 'react-hot-toast';
import { 
  Plus, 
  ChevronLeft, 
  Bookmark, 
  CheckCircle, 
  Minus, 
  Plus as PlusIcon, 
  Trash2, 
  Edit3,
  BookmarkCheck,
  CheckCircle2
} from 'lucide-react';

const QuestionCard = ({ question, onEdit, onDelete, onToggleBookmark, onToggleCameThisYear, onUpdateReadCount }) => {
  const isBookmarked = question.isBookMarked;
  const isCameThisYear = question.cameThisYear;

  return (
    <div className={`
      card relative group transition-all duration-300
      ${isBookmarked && isCameThisYear ? 'border-2 border-emerald-500 bg-emerald-50' : 
        isBookmarked ? 'border-2 border-green-400 bg-green-50' : 
        isCameThisYear ? 'border-2 border-primary/40 bg-primary/5' : ''}
    `}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <span className="bg-heading text-white px-3 py-1 rounded-full text-sm font-bold">
            Q. {question.questionNumber}{question.questionSubNumber}
          </span>
          <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-xs font-semibold">
            {question.questionMarks}
          </span>
          <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold">
            Page {question.bookPageNumber}
          </span>
        </div>
        <div className="flex gap-1">
          <button 
            onClick={() => onEdit(question)}
            className="p-2 text-secondary hover:text-primary hover:bg-white rounded-full transition-all shadow-sm"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button 
            onClick={() => onDelete(question)}
            className="p-2 text-secondary hover:text-danger hover:bg-white rounded-full transition-all shadow-sm"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <p className="text-heading font-medium leading-relaxed mb-6 whitespace-pre-wrap">
        {question.fullQuestion}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border/50">
        <div className="flex items-center gap-3 bg-white p-1 rounded-xl border border-border">
          <button 
            onClick={() => onUpdateReadCount(question._id, 'decrement')}
            className="p-1.5 hover:bg-background rounded-lg transition-colors"
          >
            <Minus className="w-4 h-4 text-secondary" />
          </button>
          <div className="flex flex-col items-center min-w-[40px]">
             <span className="text-xs font-bold text-secondary">READS</span>
             <span className="text-sm font-bold text-heading">{question.readingCount}</span>
          </div>
          <button 
            onClick={() => onUpdateReadCount(question._id, 'increment')}
            className="p-1.5 hover:bg-background rounded-lg transition-colors"
          >
            <PlusIcon className="w-4 h-4 text-primary" />
          </button>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onToggleBookmark(question._id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all
              ${isBookmarked ? 'bg-success text-white' : 'bg-white text-secondary border border-border hover:border-success hover:text-success'}
            `}
          >
            {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            {isBookmarked ? 'Marked' : 'Bookmark'}
          </button>

          <button
            onClick={() => onToggleCameThisYear(question._id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all
              ${isCameThisYear ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white text-secondary border border-border hover:border-primary hover:text-primary'}
            `}
          >
            {isCameThisYear ? <CheckCircle2 className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
            {isCameThisYear ? 'Came' : 'Came?'}
          </button>
        </div>
      </div>
    </div>
  );
};

const QuestionManagementPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [qbInfo, setQbInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  
  const [formData, setFormData] = useState({
    questionNumber: '',
    questionSubNumber: '',
    fullQuestion: '',
    bookPageNumber: '',
    questionMarks: '2 Marks'
  });

  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchQuestions();
    fetchQBInfo();
  }, [id]);

  const fetchQuestions = async () => {
    try {
      const { data } = await api.get(`/questions/${id}`);
      setQuestions(data);
    } catch (error) {
      toast.error('Failed to fetch questions');
    } finally {
      setLoading(false);
    }
  };

  const fetchQBInfo = async () => {
    try {
      const { data } = await api.get(`/question-banks`);
      const current = data.find(q => q._id === id);
      setQbInfo(current);
    } catch (error) {}
  };

  const handleOpenModal = (q = null) => {
    if (q) {
      setCurrentQuestion(q);
      setFormData({
        questionNumber: q.questionNumber,
        questionSubNumber: q.questionSubNumber,
        fullQuestion: q.fullQuestion,
        bookPageNumber: q.bookPageNumber,
        questionMarks: q.questionMarks
      });
    } else {
      setCurrentQuestion(null);
      setFormData({
        questionNumber: questions.length + 1,
        questionSubNumber: '',
        fullQuestion: '',
        bookPageNumber: '',
        questionMarks: '2 Marks'
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (currentQuestion) {
        await api.put(`/questions/${currentQuestion._id}`, formData);
        toast.success('Question updated');
      } else {
        await api.post('/questions', { ...formData, questionBankId: id });
        toast.success('Question added');
      }
      fetchQuestions();
      setIsModalOpen(false);
    } catch (error) {
      toast.error('Action failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (q) => {
    if (window.confirm('Delete this question?')) {
      try {
        await api.delete(`/questions/${q._id}`);
        toast.success('Deleted');
        fetchQuestions();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  const toggleBookmark = async (qId) => {
    try {
      await api.patch(`/questions/${qId}/bookmark`);
      fetchQuestions();
    } catch (error) {}
  };

  const toggleCameThisYear = async (qId) => {
    try {
      await api.patch(`/questions/${qId}/came-this-year`);
      fetchQuestions();
    } catch (error) {}
  };

  const updateReadCount = async (qId, action) => {
    try {
      await api.patch(`/questions/${qId}/reading-count`, { action });
      fetchQuestions();
    } catch (error) {}
  };

  const markOptions = ['2 Marks', '5 Marks', '10 Marks', '13 Marks', '15 Marks', '16 Marks'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/question-bank')}
            className="p-2 hover:bg-white rounded-xl transition-colors border border-transparent hover:border-border"
          >
            <ChevronLeft className="w-6 h-6 text-secondary" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-heading">
              {qbInfo ? `${qbInfo.subjectName} (${qbInfo.subjectCode})` : 'Questions'}
            </h2>
            <p className="text-secondary text-sm">
              {qbInfo ? `${qbInfo.examMonth} ${qbInfo.examYear} • ${qbInfo.semesterId?.name}` : 'Manage questions for this paper'}
            </p>
          </div>
        </div>
        <Button onClick={() => handleOpenModal()} className="!rounded-full shadow-lg shadow-primary/20">
          <Plus className="w-5 h-5" /> Add Question
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-secondary">Loading questions...</div>
      ) : questions.length === 0 ? (
        <div className="card text-center py-20 bg-white/50 border-dashed border-2">
          <p className="text-secondary">No questions added yet. Start by adding your first question!</p>
          <Button variant="outline" className="mt-4 mx-auto" onClick={() => handleOpenModal()}>
            Add First Question
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {questions.map((q) => (
            <QuestionCard
              key={q._id}
              question={q}
              onEdit={handleOpenModal}
              onDelete={handleDelete}
              onToggleBookmark={toggleBookmark}
              onToggleCameThisYear={toggleCameThisYear}
              onUpdateReadCount={updateReadCount}
            />
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={currentQuestion ? 'Edit Question' : 'Add New Question'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Question No"
              type="number"
              value={formData.questionNumber}
              onChange={(e) => setFormData({ ...formData, questionNumber: e.target.value })}
              required
            />
            <Input
              label="Sub No (Optional)"
              placeholder="e.g. a, b, i"
              value={formData.questionSubNumber}
              onChange={(e) => setFormData({ ...formData, questionSubNumber: e.target.value })}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-heading/80 ml-1">Full Question</label>
            <textarea
              className="input min-h-[120px] resize-none py-3"
              placeholder="Enter complete question text..."
              value={formData.fullQuestion}
              onChange={(e) => setFormData({ ...formData, fullQuestion: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Book Page No"
              type="number"
              value={formData.bookPageNumber}
              onChange={(e) => setFormData({ ...formData, bookPageNumber: e.target.value })}
              required
            />
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-heading/80 ml-1">Marks</label>
              <select
                className="input"
                value={formData.questionMarks}
                onChange={(e) => setFormData({ ...formData, questionMarks: e.target.value })}
                required
              >
                {markOptions.map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" loading={submitting}>
              {currentQuestion ? 'Update' : 'Save'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default QuestionManagementPage;
