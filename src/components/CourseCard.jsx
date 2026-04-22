import { Link } from 'react-router-dom';

export default function CourseCard({ course }) {
  return (
    <Link to={`/courses/${course.slug}`} className="block group">
      <article className="card card-hover h-full flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <span className="tag">{course.level}</span>
          <span className="font-mono text-xs text-ink-400">
            {String(course.duration_weeks || 12).padStart(2, '0')} weeks
          </span>
        </div>

        <h3 className="display-md mb-3 group-hover:text-ochre-600 transition-colors">
          {course.title}
        </h3>

        <p className="text-ink-500 leading-relaxed mb-6 flex-grow line-clamp-3">
          {course.description}
        </p>

        <div className="flex items-center justify-between pt-6 border-t border-ink-100">
          <div>
            {course.instructor && (
              <p className="text-xs text-ink-400 uppercase tracking-wider font-mono mb-1">Instructor</p>
            )}
            <p className="text-sm text-ink-700 font-medium">
              {course.instructor || 'TBA'}
            </p>
          </div>
          <div className="flex items-center gap-1 text-ink-900 font-medium">
            <span>View</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
