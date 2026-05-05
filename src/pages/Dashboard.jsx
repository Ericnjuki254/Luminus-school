import { StatCard } from '../components/StatCard';
import { 
  Users, CreditCard, TrendingUp, Coins, ArrowLeftRight, 
  Shield, Calendar, Activity 
} from 'lucide-react';
import { 
  adminData, studentNameData, transactionsData, 
  tokenSystemData, studentProgressData, dateTimeData, payDateTimeData 
} from '../data/mockData';

export const Dashboard = () => {
  const stats = [
    { title: 'Total Admins', value: adminData.length, icon: Shield, color: 'purple' },
    { title: 'Total Students', value: studentNameData.length, icon: Users, color: 'blue' },
    { title: 'Transactions', value: transactionsData.length, icon: ArrowLeftRight, color: 'green' },
    { title: 'Avg Token Balance', value: Math.round(tokenSystemData.reduce((a, b) => a + b.token_balance, 0) / tokenSystemData.length), icon: Coins, color: 'yellow' },
  ];

  const recentActivity = [
    { action: 'New student enrolled', time: '2 mins ago', type: 'student' },
    { action: 'Transaction TXN-004 completed', time: '15 mins ago', type: 'transaction' },
    { action: 'Admin role updated', time: '1 hour ago', type: 'admin' },
    { action: 'Token balance adjusted', time: '3 hours ago', type: 'token' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Overview</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Calendar className="text-blue-600" size={20} />
                <span className="font-medium text-gray-700">Active Date Configs</span>
              </div>
              <span className="text-xl font-bold text-blue-600">{dateTimeData.filter(d => d.is_active).length}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <CreditCard className="text-green-600" size={20} />
                <span className="font-medium text-gray-700">Paid Transactions</span>
              </div>
              <span className="text-xl font-bold text-green-600">{payDateTimeData.filter(d => d.status === 'Paid').length}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <TrendingUp className="text-yellow-600" size={20} />
                <span className="font-medium text-gray-700">In Progress Courses</span>
              </div>
              <span className="text-xl font-bold text-yellow-600">{studentProgressData.filter(d => d.status === 'In Progress').length}</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity, idx) => (
              <div key={idx} className="flex items-start space-x-3 pb-4 border-b border-gray-100 last:border-0">
                <div className="w-2 h-2 mt-2 rounded-full bg-blue-500"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};