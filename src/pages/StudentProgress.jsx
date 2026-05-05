import { useState } from 'react';
import { DataTable } from '../components/DataTable';
import { Modal } from '../components/Modal';
import { useModal } from '../hooks/useModal';
import { studentProgressData } from '../data/mockData';
import { Plus } from 'lucide-react';

export const StudentProgress = () => {
  const [data, setData] = useState(studentProgressData);
  const { isOpen, selectedItem, open, close } = useModal();
  const [formData, setFormData] = useState({ student_id: '', course_id: '', completion_percentage: 0, last_accessed: '', status: 'In Progress' });

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'student_id', label: 'Student ID' },
    { key: 'course_id', label: 'Course' },
    { key: 'completion_percentage', label: 'Progress %' },
    { key: 'last_accessed', label: 'Last Accessed' },
    { key: 'status', label: 'Status' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedItem) {
      setData(data.map(item => item.id === selectedItem.id ? { ...item, ...formData } : item));
    } else {
      setData([...data, { ...formData, id: data.length + 1 }]);
    }
    close();
  };

  const handleEdit = (item) => {
    setFormData({ ...item });
    open(item);
  };

  const handleAdd = () => {
    setFormData({ student_id: '', course_id: '', completion_percentage: 0, last_accessed: '', status: 'In Progress' });
    open();
  };

  const handleDelete = (item) => {
    if (window.confirm('Delete this progress record?')) {
      setData(data.filter(d => d.id !== item.id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-gray-500">Track student course completion and activity.</p>
        <button onClick={handleAdd} className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          <Plus size={18} />
          <span>Add Progress</span>
        </button>
      </div>

      <DataTable data={data} columns={columns} onEdit={handleEdit} onDelete={handleDelete} />

      <Modal isOpen={isOpen} onClose={close} title={selectedItem ? 'Edit Progress' : 'Add Progress'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Student ID</label>
              <input type="number" required value={formData.student_id} onChange={e => setFormData({...formData, student_id: parseInt(e.target.value)})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Course ID</label>
              <input required value={formData.course_id} onChange={e => setFormData({...formData, course_id: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Completion: {formData.completion_percentage}%</label>
            <input type="range" min="0" max="100" value={formData.completion_percentage} onChange={e => setFormData({...formData, completion_percentage: parseInt(e.target.value)})} className="w-full" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Last Accessed</label>
              <input type="date" required value={formData.last_accessed} onChange={e => setFormData({...formData, last_accessed: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                <option>In Progress</option>
                <option>Completed</option>
                <option>Not Started</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={close} className="px-4 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};