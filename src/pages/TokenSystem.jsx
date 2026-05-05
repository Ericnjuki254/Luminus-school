import { useState } from 'react';
import { DataTable } from '../components/DataTable';
import { Modal } from '../components/Modal';
import { useModal } from '../hooks/useModal';
import { tokenSystemData } from '../data/mockData';
import { Plus } from 'lucide-react';

export const TokenSystem = () => {
  const [data, setData] = useState(tokenSystemData);
  const { isOpen, selectedItem, open, close } = useModal();
  const [formData, setFormData] = useState({ user_id: '', token_balance: 0, total_earned: 0, total_spent: 0 });

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'user_id', label: 'User ID' },
    { key: 'token_balance', label: 'Balance' },
    { key: 'total_earned', label: 'Total Earned' },
    { key: 'total_spent', label: 'Total Spent' },
    { key: 'last_updated', label: 'Last Updated' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedItem) {
      setData(data.map(item => item.id === selectedItem.id ? { ...item, ...formData, last_updated: new Date().toISOString().split('T')[0] } : item));
    } else {
      setData([...data, { ...formData, id: data.length + 1, last_updated: new Date().toISOString().split('T')[0] }]);
    }
    close();
  };

  const handleEdit = (item) => {
    setFormData({ user_id: item.user_id, token_balance: item.token_balance, total_earned: item.total_earned, total_spent: item.total_spent });
    open(item);
  };

  const handleAdd = () => {
    setFormData({ user_id: '', token_balance: 0, total_earned: 0, total_spent: 0 });
    open();
  };

  const handleDelete = (item) => {
    if (window.confirm('Delete this token record?')) {
      setData(data.filter(d => d.id !== item.id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-gray-500">Manage student token balances and rewards.</p>
        <button onClick={handleAdd} className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          <Plus size={18} />
          <span>Add Tokens</span>
        </button>
      </div>

      <DataTable data={data} columns={columns} onEdit={handleEdit} onDelete={handleDelete} />

      <Modal isOpen={isOpen} onClose={close} title={selectedItem ? 'Edit Tokens' : 'Add Tokens'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">User ID</label>
            <input type="number" required value={formData.user_id} onChange={e => setFormData({...formData, user_id: parseInt(e.target.value)})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Balance</label>
              <input type="number" required value={formData.token_balance} onChange={e => setFormData({...formData, token_balance: parseInt(e.target.value)})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Total Earned</label>
              <input type="number" required value={formData.total_earned} onChange={e => setFormData({...formData, total_earned: parseInt(e.target.value)})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Total Spent</label>
              <input type="number" required value={formData.total_spent} onChange={e => setFormData({...formData, total_spent: parseInt(e.target.value)})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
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