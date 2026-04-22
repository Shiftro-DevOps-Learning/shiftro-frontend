import { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await signup(email, password, fullName);
      const redirectTo = location.state?.from || '/dashboard';
      navigate(redirectTo, { replace: true });
    } catch (err) {
      const detail = err.response?.data;
      if (detail?.errors?.length) {
        setError(detail.errors.map((e) => e.msg).join(' · '));
      } else {
        setError(detail?.error || 'Signup failed');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16 px-6">
      <div className="w-full max-w-md">
        <p className="eyebrow mb-4 text-center">Account · New</p>
        <h1 className="display-lg text-center mb-10">Create your account.</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="border border-red-700 bg-red-50 text-red-800 p-3 text-sm">
              {error}
            </div>
          )}
          <div>
            <label className="block text-xs font-mono uppercase tracking-widest text-ink-500 mb-2">
              Full name
            </label>
            <input
              type="text"
              required
              minLength={2}
              className="input"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              autoComplete="name"
            />
          </div>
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
              minLength={8}
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
            />
            <p className="text-xs text-ink-400 mt-2 font-mono">Minimum 8 characters</p>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
            {loading ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="text-center mt-8 text-ink-500 text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-ink-900 font-medium underline underline-offset-4 hover:text-ochre-600">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
