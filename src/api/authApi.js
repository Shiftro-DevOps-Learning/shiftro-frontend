import axios from 'axios';

const authApi = axios.create({
  baseURL: import.meta.env.VITE_AUTH_API_URL || 'http://localhost:5001/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT if present
authApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('shiftro_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authService = {
  signup: (data) => authApi.post('/auth/signup', data).then((r) => r.data),
  login: (data) => authApi.post('/auth/login', data).then((r) => r.data),
  me: () => authApi.get('/auth/me').then((r) => r.data),
};

export default authApi;
