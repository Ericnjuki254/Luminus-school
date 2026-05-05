import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Shield, Calendar, CreditCard, Users, 
  TrendingUp, Coins, FileText, ArrowLeftRight, Menu, X 
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/admin', label: 'Admin', icon: Shield },
  { path: '/date-time', label: 'Date & Time', icon: Calendar },
  { path: '/pay-date-time', label: 'Pay Date Time', icon: CreditCard },
  { path: '/students', label: 'Students', icon: Users },
  { path: '/progress', label: 'Progress', icon: TrendingUp },
  { path: '/tokens', label: 'Token System', icon: Coins },
  { path: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { path: '/transaction-log', label: 'Transaction Log', icon: FileText },
];

export const Sidebar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md"
      >
        {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white transform transition-transform duration-300
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6">
          <h1 className="text-xl font-bold tracking-wider">EDU ADMIN</h1>
          <p className="text-slate-400 text-sm mt-1">Management System</p>
        </div>

        <nav className="mt-6 px-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-blue-600 text-white' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <item.icon size={18} />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="bg-slate-800 rounded-lg p-4">
            <p className="text-xs text-slate-400">Logged in as</p>
            <p className="text-sm font-semibold mt-1">Super Admin</p>
          </div>
        </div>
      </aside>

      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
};