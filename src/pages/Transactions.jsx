import { useState } from 'react';
import { DataTable } from '../components/DataTable';
import { Modal } from '../components/Modal';
import { useModal } from '../hooks/useModal';
import { transactionsData } from '../data/mockData';
import { Plus } from 'lucide-react';

export const Transactions = () => {
  const [data, setData] = useState(transactionsData);
  const { isOpen, selectedItem, open, close } = useModal();
  const [formData, setFormData] = useState({ user_id: '', amount: 0, type: 'Payment', status: 'Pending', description: '' });

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'user_id', label: 'User ID' },
    { key: 'amount', label: 'Amount' },
    { key: 'type', label: 'Type' },
    { key: 'status', label: 'Status' },
    { key: 'description', label: 'Description' },
    { key: 'created_at', label: 'Date' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedItem) {
      setData(data.map(item => item.id === selectedItem.id ? { ...item, ...formData } : item));
    } else {
      setData([...data, { ...formData, id: data.length + 1, created_at: new Date().toISOString().split('T')[0] }]);
    }
    close();
  };

  const handleEdit = (item) => {
    setFormData({ user_id: item.user_id, amount: item.amount, type: item.type, status: item.status, description: item.description });
    open(item);
  };

  const handleAdd = () => {
    setFormData({ user_id: '', amount: 0, type: 'Payment', status: 'Pending', description: '' });
    open();
  };

  const handleDelete = (item) => {
    if (window.confirm('Delete this transaction?')) {
      setData(data.filter(d => d.id !== item.id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-gray-500">Manage financial transactions and payments.</p>
        <button onClick={handleAdd} className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          <Plus size={18} />
          <span>Add Transaction</span>
        </button>
      </div>

      <DataTable data={data} columns={columns} onEdit={handleEdit} onDelete={handleDelete} />

      <Modal isOpen={isOpen} onClose={close} title={selectedItem ? 'Edit Transaction' : 'Add Transaction'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">User ID</label>
              <input type="number" required value={formData.user_id} onChange={e => setFormData({...formData, user_id: parseInt(e.target.value)})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Amount ($)</label>
              <input type="number" step="0.01" required value={formData.amount} onChange={e => setFormData({...formData, amount: parseFloat(e.target.value)})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                <option>Payment</option>
                <option>Refund</option>
                <option>Fee</option>
                <option>Transfer</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                <option>Completed</option>
                <option>Pending</option>
                <option>Processing</option>
                <option>Failed</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" rows="3" />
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