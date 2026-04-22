import { useEffect, useState } from 'react';
import { courseService } from '../api/courseApi';
import CourseCard from '../components/CourseCard';

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    courseService.listPublic()
      .then((data) => setCourses(data.courses || []))
      .catch(() => setCourses([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'all'
    ? courses
    : courses.filter((c) => c.level === filter);

  return (
    <div className="section py-16">
      <div className="max-w-3xl mb-12">
        <p className="eyebrow mb-4">The catalog</p>
        <h1 className="display-lg mb-6">Every course. Pick one.</h1>
        <p className="text-lg text-ink-500 leading-relaxed">
          We only publish courses we'd happily take ourselves.
          Every one of them is a live cohort with a real mentor.
        </p>
      </div>

      <div className="flex gap-2 mb-10 border-b border-ink-200 pb-4 overflow-x-auto">
        {['all', 'beginner', 'intermediate', 'advanced'].map((level) => (
          <button
            key={level}
            onClick={() => setFilter(level)}
            className={`px-4 py-2 text-sm font-medium uppercase tracking-wide transition-colors whitespace-nowrap ${
              filter === level
                ? 'bg-ink-900 text-cream-50'
                : 'text-ink-500 hover:text-ink-900'
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="eyebrow">Loading courses…</p>
      ) : filtered.length === 0 ? (
        <div className="card max-w-xl">
          <p className="text-ink-500">
            {courses.length === 0
              ? 'No published courses yet. Check back soon.'
              : 'No courses in this level yet.'}
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
