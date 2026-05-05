import { useState } from 'react';
import { DataTable } from '../components/DataTable';
import { Modal } from '../components/Modal';
import { useModal } from '../hooks/useModal';
import { payDateTimeData } from '../data/mockData';
import { Plus } from 'lucide-react';

export const PayDateTime = () => {
  const [data, setData] = useState(payDateTimeData);
  const { isOpen, selectedItem, open, close } = useModal();
  const [formData, setFormData] = useState({ transaction_id: '', payment_date: '', due_date: '', grace_period: 7, status: 'Pending' });

  const columns = [
    { key: 'transaction_id', label: 'Transaction ID' },
    { key: 'payment_date', label: 'Payment Date' },
    { key: 'due_date', label: 'Due Date' },
    { key: 'grace_period', label: 'Grace (Days)' },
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
    setFormData({ transaction_id: '', payment_date: '', due_date: '', grace_period: 7, status: 'Pending' });
    open();
  };

  const handleDelete = (item) => {
    if (window.confirm('Delete this payment schedule?')) {
      setData(data.filter(d => d.id !== item.id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-gray-500">Manage payment deadlines and grace periods.</p>
        <button onClick={handleAdd} className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          <Plus size={18} />
          <span>Add Schedule</span>
        </button>
      </div>

      <DataTable data={data} columns={columns} onEdit={handleEdit} onDelete={handleDelete} />

      <Modal isOpen={isOpen} onClose={close} title={selectedItem ? 'Edit Schedule' : 'Add Schedule'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Transaction ID</label>
            <input required value={formData.transaction_id} onChange={e => setFormData({...formData, transaction_id: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Payment Date</label>
              <input type="date" required value={formData.payment_date} onChange={e => setFormData({...formData, payment_date: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
              <input type="date" required value={formData.due_date} onChange={e => setFormData({...formData, due_date: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Grace Period (Days)</label>
              <input type="number" required value={formData.grace_period} onChange={e => setFormData({...formData, grace_period: parseInt(e.target.value)})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                <option>Paid</option>
                <option>Pending</option>
                <option>Overdue</option>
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