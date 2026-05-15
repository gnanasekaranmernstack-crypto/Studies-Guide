import { useState, useEffect } from 'react';
import api from '../api';
import DataTable from '../components/common/DataTable';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import toast from 'react-hot-toast';
import { Plus } from 'lucide-react';

const SemesterPage = () => {
  const [semesters, setSemesters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentSemester, setCurrentSemester] = useState(null);
  const [formData, setFormData] = useState({ name: '', number: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchSemesters();
  }, []);

  const fetchSemesters = async () => {
    try {
      const { data } = await api.get('/semesters');
      setSemesters(data);
    } catch (error) {
      toast.error('Failed to fetch semesters');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (semester = null) => {
    if (semester) {
      setCurrentSemester(semester);
      setFormData({ name: semester.name, number: semester.number });
    } else {
      setCurrentSemester(null);
      setFormData({ name: '', number: '' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (currentSemester) {
        await api.put(`/semesters/${currentSemester._id}`, formData);
        toast.success('Semester updated successfully');
      } else {
        await api.post('/semesters', formData);
        toast.success('Semester created successfully');
      }
      fetchSemesters();
      setIsModalOpen(false);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Action failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (semester) => {
    if (window.confirm(`Are you sure you want to delete ${semester.name}?`)) {
      try {
        await api.delete(`/semesters/${semester._id}`);
        toast.success('Semester deleted');
        fetchSemesters();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  const columns = [
    { header: 'Semester Name', accessor: 'name' },
    { header: 'Number', accessor: 'number' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-heading">Semesters</h2>
          <p className="text-secondary">Manage academic semesters</p>
        </div>
        <Button onClick={() => handleOpenModal()} className="!rounded-full">
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Add Semester</span>
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={semesters}
        onEdit={handleOpenModal}
        onDelete={handleDelete}
        isLoading={loading}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={currentSemester ? 'Edit Semester' : 'Add New Semester'}
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Semester Name"
            placeholder="e.g. Semester 1"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <Input
            label="Semester Number"
            type="number"
            placeholder="e.g. 1"
            value={formData.number}
            onChange={(e) => setFormData({ ...formData, number: e.target.value })}
            required
          />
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
              {currentSemester ? 'Update' : 'Save'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default SemesterPage;
