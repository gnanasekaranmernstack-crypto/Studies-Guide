import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import toast from 'react-hot-toast';
import { BookOpen } from 'lucide-react';

const Login = () => {
  const [isResetMode, setIsResetMode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isResetMode) {
        await api.post('/admin/reset-password', { email, newPassword, confirmPassword });
        toast.success('Password reset successfully! Please login.');
        setIsResetMode(false);
        setNewPassword('');
        setConfirmPassword('');
      } else {
        const { data } = await api.post('/admin/login', { email, password });
        login(data);
        toast.success('Login successful!');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Action failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary text-white rounded-2xl shadow-lg mb-4">
            <BookOpen className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-heading">Studies Guide</h1>
          <p className="text-secondary mt-2">
            {isResetMode ? 'Reset your admin password' : 'Sign in to manage your question bank'}
          </p>
        </div>

        <div className="card shadow-xl border-none">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Email Address"
              type="email"
              placeholder="admin@studiesguide.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            
            {!isResetMode ? (
              <>
                <Input
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setIsResetMode(true)}
                    className="text-sm font-semibold text-primary hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
              </>
            ) : (
              <>
                <Input
                  label="New Password"
                  type="password"
                  placeholder="••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
                <Input
                  label="Confirm Password"
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setIsResetMode(false)}
                    className="text-sm font-semibold text-primary hover:underline"
                  >
                    Back to Login
                  </button>
                </div>
              </>
            )}

            <Button
              type="submit"
              className="w-full py-3 text-lg"
              loading={loading}
            >
              {isResetMode ? 'Reset Password' : 'Sign In'}
            </Button>
          </form>
        </div>
        
        <p className="text-center text-secondary text-sm mt-8">
          &copy; 2024 Studies Guide. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Login;
