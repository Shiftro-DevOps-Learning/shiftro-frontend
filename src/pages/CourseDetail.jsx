import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { courseService, enrollmentService } from '../api/courseApi';
import { useAuth } from '../context/AuthContext';
import { formatDate, formatPriceINR } from '../utils/format';

export default function CourseDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [enrollingId, setEnrollingId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    courseService.getBySlug(slug)
      .then(setData)
      .catch((err) => setError(err.response?.data?.error || 'Failed to load course'))
      .finally(() => setLoading(false));
  }, [slug]);

  async function handleEnroll(cohortId) {
    if (!user) {
      navigate('/login', { state: { from: `/courses/${slug}` } });
      return;
    }
    setEnrollingId(cohortId);
    setFeedback(null);
    try {
      await enrollmentService.enroll(cohortId);
      setFeedback({ type: 'success', message: 'Seat reserved. See it in your dashboard.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.response?.data?.error || 'Could not reserve seat',
      });
    } finally {
      setEnrollingId(null);
    }
  }

  if (loading) return <div className="section py-16"><p className="eyebrow">Loading…</p></div>;
  if (error) return (
    <div className="section py-16 max-w-xl">
      <p className="text-red-700 mb-4">{error}</p>
      <Link to="/courses" className="btn-secondary">← Back to courses</Link>
    </div>
  );

  const { course, cohorts } = data;

  return (
    <div className="section py-16">
      <Link to="/courses" className="eyebrow mb-8 inline-block hover:text-ink-900 transition-colors">
        ← All courses
      </Link>

      <div className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="tag">{course.level}</span>
            <span className="font-mono text-xs text-ink-400 uppercase tracking-widest">
              {course.duration_weeks} weeks
            </span>
          </div>

          <h1 className="display-lg mb-6">{course.title}</h1>

          <p className="text-xl text-ink-500 leading-relaxed mb-10 border-l-2 border-ochre-500 pl-6 italic font-display font-light">
            {course.description}
          </p>

          {course.syllabus && (
            <div className="mb-12">
              <p className="eyebrow mb-4">Syllabus</p>
              <div className="prose prose-lg max-w-none text-ink-700 whitespace-pre-line leading-relaxed">
                {course.syllabus}
              </div>
            </div>
          )}

          {course.instructor && (
            <div className="border-t border-ink-200 pt-8">
              <p className="eyebrow mb-2">Taught by</p>
              <p className="display-md">{course.instructor}</p>
            </div>
          )}
        </div>

        {/* Sticky enrollment sidebar */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24 space-y-6">
            <div className="card bg-ink-900 text-cream-50 border-ink-900">
              <p className="eyebrow text-ochre-500 mb-3">Enrollment</p>
              <p className="font-display text-4xl mb-1">
                {course.price_inr > 0 ? formatPriceINR(course.price_inr) : 'Free'}
              </p>
              <p className="text-sm text-ink-300 mb-6">One-time · Per cohort</p>

              {feedback && (
                <div className={`p-3 mb-4 text-sm ${
                  feedback.type === 'success'
                    ? 'bg-ochre-500/20 text-ochre-500 border border-ochre-500'
                    : 'bg-red-900/30 text-red-200 border border-red-700'
                }`}>
                  {feedback.message}
                </div>
              )}

              <p className="text-sm text-ink-300 mb-3 uppercase tracking-wider font-mono">
                Upcoming batches
              </p>

              {cohorts.length === 0 ? (
                <p className="text-sm text-ink-300 italic">
                  No batches scheduled yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {cohorts.filter((c) => c.status === 'upcoming').map((cohort) => (
                    <div key={cohort.id} className="border-t border-ink-700 pt-3">
                      <p className="font-medium text-cream-50">{cohort.name}</p>
                      <p className="text-xs text-ink-300 mb-2 font-mono">
                        {formatDate(cohort.start_date)} → {formatDate(cohort.end_date)}
                      </p>
                      <button
                        onClick={() => handleEnroll(cohort.id)}
                        disabled={enrollingId === cohort.id}
                        className="w-full px-4 py-2 bg-cream-50 text-ink-900 font-medium text-sm hover:bg-ochre-500 hover:text-cream-50 transition-colors disabled:opacity-50"
                      >
                        {enrollingId === cohort.id
                          ? 'Reserving…'
                          : user
                            ? 'Reserve seat'
                            : 'Login & reserve'}
                      </button>
                    </div>
                  ))}
                  {cohorts.filter((c) => c.status === 'upcoming').length === 0 && (
                    <p className="text-sm text-ink-300 italic border-t border-ink-700 pt-3">
                      All cohorts currently in progress. New batches coming soon.
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="card">
              <p className="eyebrow mb-3">What you get</p>
              <ul className="space-y-2 text-sm text-ink-700">
                <li className="flex gap-2"><span className="text-ochre-600">•</span> Live weekly sessions</li>
                <li className="flex gap-2"><span className="text-ochre-600">•</span> Small cohort (max 30)</li>
                <li className="flex gap-2"><span className="text-ochre-600">•</span> Direct mentor access</li>
                <li className="flex gap-2"><span className="text-ochre-600">•</span> Project-based learning</li>
                <li className="flex gap-2"><span className="text-ochre-600">•</span> Certificate on completion</li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
