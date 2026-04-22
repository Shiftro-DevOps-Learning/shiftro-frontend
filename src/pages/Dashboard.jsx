import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { enrollmentService } from '../api/courseApi';
import { useAuth } from '../context/AuthContext';
import { formatDate } from '../utils/format';

export default function Dashboard() {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);

  async function refresh() {
    const data = await enrollmentService.mine();
    setEnrollments(data.enrollments || []);
  }

  useEffect(() => {
    refresh().catch(() => setEnrollments([])).finally(() => setLoading(false));
  }, []);

  async function handleWithdraw(cohortId) {
    if (!confirm('Withdraw from this cohort?')) return;
    setActionId(cohortId);
    try {
      await enrollmentService.withdraw(cohortId);
      await refresh();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to withdraw');
    } finally {
      setActionId(null);
    }
  }

  const active = enrollments.filter((e) => e.status !== 'withdrawn');
  const withdrawn = enrollments.filter((e) => e.status === 'withdrawn');

  return (
    <div className="section py-16">
      <div className="mb-12">
        <p className="eyebrow mb-3">Your account</p>
        <h1 className="display-lg">
          Hello, <span className="italic text-ochre-600">{user?.fullName.split(' ')[0]}</span>.
        </h1>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-12">
        <div className="card">
          <p className="eyebrow mb-2">Active enrollments</p>
          <p className="display-md">{active.length}</p>
        </div>
        <div className="card">
          <p className="eyebrow mb-2">Upcoming sessions</p>
          <p className="display-md text-ink-300">—</p>
          <p className="text-xs text-ink-400 mt-1 font-mono">Coming in v2</p>
        </div>
        <div className="card">
          <p className="eyebrow mb-2">Completed courses</p>
          <p className="display-md">0</p>
        </div>
      </div>

      <div className="flex items-end justify-between mb-6">
        <h2 className="display-md">Your cohorts</h2>
        <Link to="/courses" className="btn-ghost">Browse more →</Link>
      </div>

      {loading ? (
        <p className="eyebrow">Loading…</p>
      ) : active.length === 0 ? (
        <div className="card max-w-2xl">
          <p className="text-ink-500 mb-4">
            You haven't reserved any seats yet.
          </p>
          <Link to="/courses" className="btn-primary">Browse courses</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {active.map((e) => (
            <div key={e.id} className="card flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <Link
                    to={`/courses/${e.course_slug}`}
                    className="display-md hover:text-ochre-600 transition-colors"
                  >
                    {e.course_title}
                  </Link>
                  <span className={`tag ${
                    e.status === 'confirmed'
                      ? 'border-ochre-500 text-ochre-600'
                      : 'border-ink-300 text-ink-500'
                  }`}>
                    {e.status}
                  </span>
                </div>
                <p className="text-sm text-ink-500 font-mono">
                  {e.cohort_name} · {formatDate(e.start_date)} → {formatDate(e.end_date)}
                </p>
              </div>
              <button
                onClick={() => handleWithdraw(e.cohort_id)}
                disabled={actionId === e.cohort_id}
                className="btn-ghost text-red-700 hover:text-red-900 disabled:opacity-50"
              >
                {actionId === e.cohort_id ? 'Withdrawing…' : 'Withdraw'}
              </button>
            </div>
          ))}
        </div>
      )}

      {withdrawn.length > 0 && (
        <div className="mt-12">
          <h3 className="eyebrow mb-4">Past withdrawals</h3>
          <div className="space-y-2">
            {withdrawn.map((e) => (
              <div key={e.id} className="text-sm text-ink-400 font-mono">
                {e.course_title} · {e.cohort_name} · {formatDate(e.enrolled_at)}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
