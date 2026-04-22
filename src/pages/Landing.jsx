import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { courseService } from '../api/courseApi';
import CourseCard from '../components/CourseCard';

export default function Landing() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    courseService.listPublic()
      .then((data) => setCourses((data.courses || []).slice(0, 3)))
      .catch(() => setCourses([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="section grid md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8 animate-fade-up">
            <p className="eyebrow mb-6">Live cohort-based learning · Est. 2026</p>
            <h1 className="display-xl mb-8">
              Learning that
              <br />
              <span className="italic font-normal text-ochre-600">actually</span> sticks.
            </h1>
            <p className="text-lg md:text-xl text-ink-500 max-w-2xl leading-relaxed mb-10">
              Shiftro runs small, live cohorts taught by practitioners.
              No dusty recordings. No ghost towns of a Discord.
              Just twelve weeks, a real mentor, and a room full of people becoming better.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/courses" className="btn-primary">Browse courses</Link>
              <Link to="/about" className="btn-secondary">How it works</Link>
            </div>
          </div>

          <div className="md:col-span-4 hidden md:block">
            <div className="relative">
              <div className="border border-ink-900 aspect-[3/4] p-6 bg-cream-100 flex flex-col justify-between relative">
                <div>
                  <p className="eyebrow mb-2">Next cohort</p>
                  <p className="font-mono text-2xl text-ink-900">2026.Q2</p>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="font-mono text-xs text-ink-400">Batch size</p>
                    <p className="font-display text-3xl">30 max</p>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-ink-400">Format</p>
                    <p className="font-display text-3xl italic">Live</p>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-ink-400">Duration</p>
                    <p className="font-display text-3xl">12 weeks</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-3 -right-3 w-20 h-20 bg-ochre-500 text-cream-50 rounded-full flex items-center justify-center font-mono text-xs uppercase tracking-widest rotate-12">
                Limited
              </div>
            </div>
          </div>
        </div>

        {/* Diagonal decorative line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-ink-200" />
      </section>

      {/* How it works */}
      <section className="py-24 bg-cream-100">
        <div className="section">
          <div className="max-w-3xl mb-16">
            <p className="eyebrow mb-4">The method</p>
            <h2 className="display-lg">
              Three ingredients.
              <br />
              Nothing else wastes your time.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                number: '01',
                title: 'Live, not recorded.',
                body: 'Every session is live. Ask questions when you have them. Get stuck, get unstuck, move on.'
              },
              {
                number: '02',
                title: 'Small cohorts, real peers.',
                body: 'Thirty people per batch. You know everyone. Everyone knows you. The group project actually matters.'
              },
              {
                number: '03',
                title: 'Mentors who ship.',
                body: 'Taught by people building real systems at real companies. Not content creators with a webcam.'
              }
            ].map((item) => (
              <div key={item.number} className="relative">
                <p className="font-mono text-sm text-ochre-600 mb-4">{item.number}</p>
                <h3 className="display-md mb-3">{item.title}</h3>
                <p className="text-ink-500 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured courses */}
      <section className="py-24">
        <div className="section">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="eyebrow mb-4">Current catalog</p>
              <h2 className="display-lg">Courses open now.</h2>
            </div>
            <Link to="/courses" className="btn-ghost group">
              View all courses
              <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>

          {loading ? (
            <p className="text-ink-400">Loading…</p>
          ) : courses.length === 0 ? (
            <div className="card max-w-xl">
              <p className="text-ink-500 mb-2">No published courses yet.</p>
              <p className="text-sm text-ink-400">
                Courses will appear here once the team publishes them from the admin panel.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-ink-900 text-cream-50">
        <div className="section grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8">
            <p className="eyebrow text-ochre-500 mb-4">Ready when you are</p>
            <h2 className="display-lg text-cream-50 mb-6">
              Don't scroll TikTok tonight.
              <br />
              Browse what we're teaching instead.
            </h2>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <Link
              to="/courses"
              className="inline-flex items-center justify-center px-8 py-4 bg-cream-50 text-ink-900 font-medium hover:bg-ochre-500 hover:text-cream-50 transition-colors"
            >
              Explore courses →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
