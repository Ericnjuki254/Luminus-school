import { useState } from 'react';
import { DataTable } from '../components/DataTable';
import { Modal } from '../components/Modal';
import { useModal } from '../hooks/useModal';
import { dateTimeData } from '../data/mockData';
import { Plus } from 'lucide-react';

export const DateTime = () => {
  const [data, setData] = useState(dateTimeData);
  const { isOpen, selectedItem, open, close } = useModal();
  const [formData, setFormData] = useState({ label: '', date_value: '', time_value: '', timezone: 'EST', is_active: true });

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'label', label: 'Label' },
    { key: 'date_value', label: 'Date' },
    { key: 'time_value', label: 'Time' },
    { key: 'timezone', label: 'Timezone' },
    { key: 'is_active', label: 'Active' },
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
    setFormData({ label: '', date_value: '', time_value: '', timezone: 'EST', is_active: true });
    open();
  };

  const handleDelete = (item) => {
    if (window.confirm('Delete this date configuration?')) {
      setData(data.filter(d => d.id !== item.id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-gray-500">Manage important dates and times for the academic calendar.</p>
        <button onClick={handleAdd} className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          <Plus size={18} />
          <span>Add Date</span>
        </button>
      </div>

      <DataTable data={data} columns={columns} onEdit={handleEdit} onDelete={handleDelete} />

      <Modal isOpen={isOpen} onClose={close} title={selectedItem ? 'Edit Date' : 'Add Date'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Label</label>
            <input required value={formData.label} onChange={e => setFormData({...formData, label: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input type="date" required value={formData.date_value} onChange={e => setFormData({...formData, date_value: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
              <input type="time" required value={formData.time_value} onChange={e => setFormData({...formData, time_value: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Timezone</label>
              <select value={formData.timezone} onChange={e => setFormData({...formData, timezone: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                <option>EST</option>
                <option>PST</option>
                <option>CST</option>
                <option>MST</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Active</label>
              <select value={formData.is_active} onChange={e => setFormData({...formData, is_active: e.target.value === 'true'})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                <option value="true">Yes</option>
                <option value="false">No</option>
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