import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './layouts/MainLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SemesterPage from './pages/SemesterPage';
import QuestionBankPage from './pages/QuestionBankPage';
import QuestionManagementPage from './pages/QuestionManagementPage';
import Profile from './pages/Profile';

function App() {
  return (
    <AuthProvider>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/semester" element={<SemesterPage />} />
          <Route path="/question-bank" element={<QuestionBankPage />} />
          <Route path="/question-bank/view/:id" element={<QuestionManagementPage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
