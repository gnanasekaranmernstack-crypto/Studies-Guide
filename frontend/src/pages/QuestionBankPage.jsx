import { useState, useEffect } from 'react';
import api from '../api';
import DataTable from '../components/common/DataTable';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import toast from 'react-hot-toast';
import { Plus, Eye, ListFilter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const QuestionBankPage = () => {
  const [qbs, setQbs] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentQb, setCurrentQb] = useState(null);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    semesterId: '',
    subjectName: '',
    subjectCode: '',
    examYear: new Date().getFullYear(),
    examMonth: 'April/May'
  });

  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchQBs();
    fetchSemesters();
  }, []);

  const fetchQBs = async () => {
    try {
      const { data } = await api.get('/question-banks');
      setQbs(data);
    } catch (error) {
      toast.error('Failed to fetch question banks');
    } finally {
      setLoading(false);
    }
  };

  const fetchSemesters = async () => {
    try {
      const { data } = await api.get('/semesters');
      setSemesters(data);
    } catch (error) {}
  };

  const handleOpenModal = (qb = null) => {
    if (qb) {
      setCurrentQb(qb);
      setFormData({
        semesterId: qb.semesterId?._id || qb.semesterId,
        subjectName: qb.subjectName,
        subjectCode: qb.subjectCode,
        examYear: qb.examYear,
        examMonth: qb.examMonth
      });
    } else {
      setCurrentQb(null);
      setFormData({
        semesterId: semesters[0]?._id || '',
        subjectName: '',
        subjectCode: '',
        examYear: new Date().getFullYear(),
        examMonth: 'April/May'
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (currentQb) {
        await api.put(`/question-banks/${currentQb._id}`, formData);
        toast.success('Question Bank updated');
      } else {
        await api.post('/question-banks', formData);
        toast.success('Question Bank created');
      }
      fetchQBs();
      setIsModalOpen(false);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Action failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (qb) => {
    if (window.confirm(`Delete ${qb.subjectName} (${qb.examYear})?`)) {
      try {
        await api.delete(`/question-banks/${qb._id}`);
        toast.success('Deleted');
        fetchQBs();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  const columns = [
    { 
      header: 'Semester', 
      accessor: 'semesterId',
      render: (row) => row.semesterId?.name || 'N/A'
    },
    { header: 'Subject Name', accessor: 'subjectName' },
    { header: 'Subject Code', accessor: 'subjectCode' },
    { header: 'Year', accessor: 'examYear' },
    { header: 'Month', accessor: 'examMonth' },
    {
      header: 'Questions',
      render: (row) => (
        <Button 
          variant="outline" 
          size="sm" 
          className="!py-1 !px-3 text-xs"
          onClick={() => navigate(`/question-bank/view/${row._id}`)}
        >
          <Eye className="w-3 h-3" /> View
        </Button>
      )
    }
  ];

  const months = ['April/May', 'Nov/Dec', 'Jan/Feb', 'June/July'];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-heading">Question Banks</h2>
          <p className="text-secondary">Organize question papers by subject</p>
        </div>
        <Button onClick={() => handleOpenModal()} className="!rounded-full">
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Add Question Bank</span>
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={qbs}
        onEdit={handleOpenModal}
        onDelete={handleDelete}
        isLoading={loading}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={currentQb ? 'Edit Question Bank' : 'Add Question Bank'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-heading/80 ml-1">Semester</label>
            <select
              className="input"
              value={formData.semesterId}
              onChange={(e) => setFormData({ ...formData, semesterId: e.target.value })}
              required
            >
              <option value="">Select Semester</option>
              {semesters.map(s => (
                <option key={s._id} value={s._id}>{s.name}</option>
              ))}
            </select>
          </div>
          
          <Input
            label="Subject Name"
            placeholder="e.g. Engineering Mathematics"
            value={formData.subjectName}
            onChange={(e) => setFormData({ ...formData, subjectName: e.target.value })}
            required
          />
          
          <Input
            label="Subject Code"
            placeholder="e.g. MA3151"
            value={formData.subjectCode}
            onChange={(e) => setFormData({ ...formData, subjectCode: e.target.value })}
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Exam Year"
              type="number"
              value={formData.examYear}
              onChange={(e) => setFormData({ ...formData, examYear: e.target.value })}
              required
            />
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-heading/80 ml-1">Exam Month</label>
              <select
                className="input"
                value={formData.examMonth}
                onChange={(e) => setFormData({ ...formData, examMonth: e.target.value })}
                required
              >
                {months.map(m => (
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
              {currentQb ? 'Update' : 'Save'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default QuestionBankPage;
