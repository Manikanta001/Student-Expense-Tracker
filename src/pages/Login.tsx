import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiLogin } from '@/lib/api';
import { useAuth } from '@/lib/auth';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const { token, user } = await apiLogin({ email, password });
      login(token, user);
      navigate('/');
    } catch (err: any) {
      try {
        const json = await err.json();
        setError(json.message || 'Login failed');
      } catch (_) {
        setError('Login failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-md p-6 bg-card rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-4">Sign In</h1>
        {error && <div className="text-sm text-red-600 mb-3">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              className="w-full input"
              value={email}
              onChange={e => setEmail(e.target.value)}
              type="email"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Password</label>
            <input
              className="w-full input"
              value={password}
              onChange={e => setPassword(e.target.value)}
              type="password"
              required
            />
          </div>
          <div className="flex items-center justify-between">
            <button className="btn" disabled={loading} type="submit">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
            <Link to="/signup" className="text-sm text-primary">
              Create account
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
