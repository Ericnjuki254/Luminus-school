import { Sidebar } from './Sidebar.jsx';
import { Header } from './Header.jsx';
import { useLocation } from 'react-router-dom';

const titles = {
  '/': 'Dashboard',
  '/admin': 'Admin Management',
  '/date-time': 'Date & Time Configuration',
  '/pay-date-time': 'Payment Scheduling',
  '/students': 'Student Directory',
  '/progress': 'Student Progress',
  '/tokens': 'Token System',
  '/transactions': 'Transactions',
  '/transaction-log': 'Transaction Log',
};

export const Layout = ({ children }) => {
  const location = useLocation();
  const title = titles[location.pathname] || 'Dashboard';

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={title} />
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
};