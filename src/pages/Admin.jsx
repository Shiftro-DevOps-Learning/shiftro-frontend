import { useEffect, useState } from 'react';
import { courseService, cohortService } from '../api/courseApi';
import { formatDate, formatPriceINR } from '../utils/format';

function emptyCourse() {
  return {
    title: '', description: '', syllabus: '', instructor: '',
    durationWeeks: 12, priceInr: 0, level: 'beginner', isPublished: false,
  };
}

function emptyCohort(courseId) {
  return {
    courseId, name: '', startDate: '', endDate: '', capacity: 30, status: 'upcoming',
  };
}

export default function Admin() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [courseForm, setCourseForm] = useState(null); // null | emptyCourse() | existing course
  const [cohortForm, setCohortForm] = useState(null);

  async function refresh() {
    setLoading(true);
    try {
      const data = await courseService.listAll();
      setCourses(data.courses || []);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load courses');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { refresh(); }, []);

  async function saveCourse(e) {
    e.preventDefault();
    try {
      if (courseForm.id) {
        await courseService.update(courseForm.id, courseForm);
      } else {
        await courseService.create(courseForm);
      }
      setCourseForm(null);
      await refresh();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to save course');
    }
  }

  async function deleteCourse(id) {
    if (!confirm('Delete this course and all its cohorts? This cannot be undone.')) return;
    try {
      await courseService.remove(id);
      await refresh();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete');
    }
  }

  async function saveCohort(e) {
    e.preventDefault();
    try {
      await cohortService.create(cohortForm);
      setCohortForm(null);
      await refresh();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to save cohort');
    }
  }

  return (
    <div className="section py-16">
      <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
        <div>
          <p className="eyebrow mb-3">Admin console</p>
          <h1 className="display-lg">Course management.</h1>
        </div>
        <button onClick={() => setCourseForm(emptyCourse())} className="btn-primary">
          + New course
        </button>
      </div>

      {error && (
        <div className="border border-red-700 bg-red-50 text-red-800 p-4 mb-6 text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <p className="eyebrow">Loading…</p>
      ) : courses.length === 0 ? (
        <div className="card max-w-2xl">
          <p className="text-ink-500 mb-4">No courses yet. Create your first one.</p>
          <button onClick={() => setCourseForm(emptyCourse())} className="btn-primary">
            + Create first course
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {courses.map((c) => (
            <CourseRow
              key={c.id}
              course={c}
              onEdit={() => setCourseForm({
                ...c,
                durationWeeks: c.duration_weeks,
                priceInr: c.price_inr,
                isPublished: c.is_published,
              })}
              onDelete={() => deleteCourse(c.id)}
              onAddCohort={() => setCohortForm(emptyCohort(c.id))}
            />
          ))}
        </div>
      )}

      {courseForm && (
        <Modal onClose={() => setCourseForm(null)} title={courseForm.id ? 'Edit course' : 'New course'}>
          <form onSubmit={saveCourse} className="space-y-4">
            <Field label="Title" required>
              <input
                type="text" required className="input" value={courseForm.title}
                onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
              />
            </Field>
            <Field label="Description" required>
              <textarea
                required rows={3} className="input resize-none" value={courseForm.description}
                onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
              />
            </Field>
            <Field label="Syllabus (markdown supported)">
              <textarea
                rows={6} className="input resize-none font-mono text-sm" value={courseForm.syllabus || ''}
                onChange={(e) => setCourseForm({ ...courseForm, syllabus: e.target.value })}
              />
            </Field>
            <Field label="Instructor">
              <input
                type="text" className="input" value={courseForm.instructor || ''}
                onChange={(e) => setCourseForm({ ...courseForm, instructor: e.target.value })}
              />
            </Field>
            <div className="grid grid-cols-3 gap-4">
              <Field label="Duration (weeks)">
                <input
                  type="number" min="1" className="input" value={courseForm.durationWeeks}
                  onChange={(e) => setCourseForm({ ...courseForm, durationWeeks: parseInt(e.target.value, 10) || 0 })}
                />
              </Field>
              <Field label="Price (₹)">
                <input
                  type="number" min="0" className="input" value={courseForm.priceInr}
                  onChange={(e) => setCourseForm({ ...courseForm, priceInr: parseInt(e.target.value, 10) || 0 })}
                />
              </Field>
              <Field label="Level">
                <select
                  className="input" value={courseForm.level}
                  onChange={(e) => setCourseForm({ ...courseForm, level: e.target.value })}
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </Field>
            </div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox" checked={!!courseForm.isPublished}
                onChange={(e) => setCourseForm({ ...courseForm, isPublished: e.target.checked })}
                className="w-5 h-5 accent-ink-900"
              />
              <span className="text-sm text-ink-700">Publish (visible on public catalog)</span>
            </label>
            <div className="flex gap-3 pt-4">
              <button type="submit" className="btn-primary flex-1">
                {courseForm.id ? 'Save changes' : 'Create course'}
              </button>
              <button type="button" onClick={() => setCourseForm(null)} className="btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </Modal>
      )}

      {cohortForm && (
        <Modal onClose={() => setCohortForm(null)} title="New cohort">
          <form onSubmit={saveCohort} className="space-y-4">
            <Field label="Batch name (e.g. 'Jan 2026 Batch')" required>
              <input
                type="text" required className="input" value={cohortForm.name}
                onChange={(e) => setCohortForm({ ...cohortForm, name: e.target.value })}
              />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Start date" required>
                <input
                  type="date" required className="input" value={cohortForm.startDate}
                  onChange={(e) => setCohortForm({ ...cohortForm, startDate: e.target.value })}
                />
              </Field>
              <Field label="End date" required>
                <input
                  type="date" required className="input" value={cohortForm.endDate}
                  onChange={(e) => setCohortForm({ ...cohortForm, endDate: e.target.value })}
                />
              </Field>
            </div>
            <Field label="Capacity">
              <input
                type="number" min="1" className="input" value={cohortForm.capacity}
                onChange={(e) => setCohortForm({ ...cohortForm, capacity: parseInt(e.target.value, 10) || 30 })}
              />
            </Field>
            <div className="flex gap-3 pt-4">
              <button type="submit" className="btn-primary flex-1">Create cohort</button>
              <button type="button" onClick={() => setCohortForm(null)} className="btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

function CourseRow({ course, onEdit, onDelete, onAddCohort }) {
  return (
    <div className="card">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <h3 className="display-md truncate">{course.title}</h3>
            <span className={`tag ${course.is_published ? 'border-ochre-500 text-ochre-600' : ''}`}>
              {course.is_published ? 'published' : 'draft'}
            </span>
            <span className="tag">{course.level}</span>
          </div>
          <p className="text-sm text-ink-500 mb-2 line-clamp-2">{course.description}</p>
          <p className="text-xs text-ink-400 font-mono">
            {course.duration_weeks} weeks · {formatPriceINR(course.price_inr)} · {course.instructor || 'TBA'}
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={onAddCohort} className="btn-ghost text-sm">+ Cohort</button>
          <button onClick={onEdit} className="btn-ghost text-sm">Edit</button>
          <button onClick={onDelete} className="btn-ghost text-red-700 text-sm">Delete</button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, required, children }) {
  return (
    <div>
      <label className="block text-xs font-mono uppercase tracking-widest text-ink-500 mb-2">
        {label}{required && <span className="text-red-700 ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/50" onClick={onClose}>
      <div
        className="bg-cream-50 border border-ink-900 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-ink-200 p-6 flex items-center justify-between sticky top-0 bg-cream-50">
          <h2 className="display-md">{title}</h2>
          <button onClick={onClose} className="text-ink-500 hover:text-ink-900 text-2xl leading-none">×</button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
