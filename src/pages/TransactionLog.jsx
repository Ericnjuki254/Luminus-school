import { useState } from 'react';
import { DataTable } from '../components/DataTable';
import { Modal } from '../components/Modal';
import { useModal } from '../hooks/useModal';
import { transactionLogData } from '../data/mockData';
import { Plus } from 'lucide-react';

export const TransactionLog = () => {
  const [data, setData] = useState(transactionLogData);
  const { isOpen, selectedItem, open, close } = useModal();
  const [formData, setFormData] = useState({ transaction_id: '', action: 'Created', performed_by: '', details: '' });

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'transaction_id', label: 'Transaction ID' },
    { key: 'action', label: 'Action' },
    { key: 'performed_by', label: 'Performed By' },
    { key: 'timestamp', label: 'Timestamp' },
    { key: 'details', label: 'Details' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const timestamp = new Date().toISOString().replace('T', ' ').split('.')[0];
    if (selectedItem) {
      setData(data.map(item => item.id === selectedItem.id ? { ...item, ...formData } : item));
    } else {
      setData([...data, { ...formData, id: data.length + 1, timestamp }]);
    }
    close();
  };

  const handleEdit = (item) => {
    setFormData({ transaction_id: item.transaction_id, action: item.action, performed_by: item.performed_by, details: item.details });
    open(item);
  };

  const handleAdd = () => {
    setFormData({ transaction_id: '', action: 'Created', performed_by: '', details: '' });
    open();
  };

  const handleDelete = (item) => {
    if (window.confirm('Delete this log entry?')) {
      setData(data.filter(d => d.id !== item.id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-gray-500">Audit trail for all transaction modifications.</p>
        <button onClick={handleAdd} className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          <Plus size={18} />
          <span>Add Log Entry</span>
        </button>
      </div>

      <DataTable data={data} columns={columns} onEdit={handleEdit} onDelete={handleDelete} />

      <Modal isOpen={isOpen} onClose={close} title={selectedItem ? 'Edit Log Entry' : 'Add Log Entry'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Transaction ID</label>
            <input required value={formData.transaction_id} onChange={e => setFormData({...formData, transaction_id: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Action</label>
              <select value={formData.action} onChange={e => setFormData({...formData, action: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                <option>Created</option>
                <option>Updated</option>
                <option>Deleted</option>
                <option>Viewed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Performed By</label>
              <input required value={formData.performed_by} onChange={e => setFormData({...formData, performed_by: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Details</label>
            <textarea required value={formData.details} onChange={e => setFormData({...formData, details: e.target.value})} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" rows="3" />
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