import axios from 'axios';

const courseApi = axios.create({
  baseURL: import.meta.env.VITE_COURSE_API_URL || 'http://localhost:5002/api',
  headers: { 'Content-Type': 'application/json' },
});

courseApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('shiftro_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const courseService = {
  listPublic: () => courseApi.get('/courses').then((r) => r.data),
  listAll: () => courseApi.get('/courses/admin/all').then((r) => r.data),
  getBySlug: (slug) => courseApi.get(`/courses/slug/${slug}`).then((r) => r.data),
  create: (data) => courseApi.post('/courses', data).then((r) => r.data),
  update: (id, data) => courseApi.patch(`/courses/${id}`, data).then((r) => r.data),
  remove: (id) => courseApi.delete(`/courses/${id}`).then((r) => r.data),
};

export const cohortService = {
  create: (data) => courseApi.post('/cohorts', data).then((r) => r.data),
  update: (id, data) => courseApi.patch(`/cohorts/${id}`, data).then((r) => r.data),
  remove: (id) => courseApi.delete(`/cohorts/${id}`).then((r) => r.data),
};

export const enrollmentService = {
  enroll: (cohortId) => courseApi.post('/enrollments', { cohortId }).then((r) => r.data),
  mine: () => courseApi.get('/enrollments/me').then((r) => r.data),
  withdraw: (cohortId) => courseApi.delete(`/enrollments/cohort/${cohortId}`).then((r) => r.data),
  listForCohort: (cohortId) => courseApi.get(`/enrollments/cohort/${cohortId}`).then((r) => r.data),
  confirm: (id) => courseApi.patch(`/enrollments/${id}/confirm`).then((r) => r.data),
};

export default courseApi;
