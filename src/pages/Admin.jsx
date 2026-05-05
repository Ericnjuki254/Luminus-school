import { useState } from 'react';
import { DataTable } from '../components/DataTable';
import { Modal } from '../components/Modal';
import { useModal } from '../hooks/useModal';  // stays .js — no JSX in this file
import { adminData } from '../data/mockData';
import { Plus } from 'lucide-react';

export const Admin = () => {
  const [data, setData] = useState(adminData);
  const { isOpen, selectedItem, open, close } = useModal();
  const [formData, setFormData] = useState({ username: '', email: '', role: 'Viewer', status: 'Active' });

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'username', label: 'Username' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
    { key: 'status', label: 'Status' },
    { key: 'created_at', label: 'Created' },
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
    setFormData({ username: item.username, email: item.email, role: item.role, status: item.status });
    open(item);
  };

  const handleAdd = () => {
    setFormData({ username: '', email: '', role: 'Viewer', status: 'Active' });
    open();
  };

  const handleDelete = (item) => {
    if (window.confirm('Are you sure you want to delete this admin?')) {
      setData(data.filter(d => d.id !== item.id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-gray-500">Manage system administrators and their permissions.</p>
        <button 
          onClick={handleAdd}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={18} />
          <span>Add Admin</span>
        </button>
      </div>

      <DataTable 
        data={data} 
        columns={columns} 
        onEdit={handleEdit} 
        onDelete={handleDelete}
      />

      <Modal 
        isOpen={isOpen} 
        onClose={close} 
        title={selectedItem ? 'Edit Admin' : 'Add Admin'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input 
              required
              value={formData.username}
              onChange={e => setFormData({...formData, username: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email"
              required
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
              <select 
                value={formData.role}
                onChange={e => setFormData({...formData, role: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option>Super Admin</option>
                <option>Editor</option>
                <option>Viewer</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select 
                value={formData.status}
                onChange={e => setFormData({...formData, status: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={close} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};