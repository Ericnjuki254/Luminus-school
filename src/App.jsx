import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Admin } from './pages/Admin';
import { DateTime } from './pages/DateTime';
import { PayDateTime } from './pages/PayDateTime';
import { StudentName } from './pages/StudentName';
import { StudentProgress } from './pages/StudentProgress';
import { TokenSystem } from './pages/TokenSystem';
import { Transactions } from './pages/Transactions';
import { TransactionLog } from './pages/TransactionLog';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/date-time" element={<DateTime />} />
          <Route path="/pay-date-time" element={<PayDateTime />} />
          <Route path="/students" element={<StudentName />} />
          <Route path="/progress" element={<StudentProgress />} />
          <Route path="/tokens" element={<TokenSystem />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/transaction-log" element={<TransactionLog />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;