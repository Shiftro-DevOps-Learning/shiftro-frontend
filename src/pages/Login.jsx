import { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const user = await login(email, password);
      const redirectTo =
        location.state?.from ||
        (user.role === 'admin' ? '/admin' : '/dashboard');
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16 px-6">
      <div className="w-full max-w-md">
        <p className="eyebrow mb-4 text-center">Account · Login</p>
        <h1 className="display-lg text-center mb-10">Welcome back.</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="border border-red-700 bg-red-50 text-red-800 p-3 text-sm">
              {error}
            </div>
          )}
          <div>
            <label className="block text-xs font-mono uppercase tracking-widest text-ink-500 mb-2">
              Email
            </label>
            <input
              type="email"
              required
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase tracking-widest text-ink-500 mb-2">
              Password
            </label>
            <input
              type="password"
              required
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="text-center mt-8 text-ink-500 text-sm">
          Don't have an account?{' '}
          <Link to="/signup" className="text-ink-900 font-medium underline underline-offset-4 hover:text-ochre-600">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
