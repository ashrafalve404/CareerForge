import axios from 'axios';

const API_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const registerUser = async (email, password) => {
  const response = await api.post('/api/auth/register', { email, password });
  return response.data;
};

export const loginUser = async (email, password) => {
  const formData = new URLSearchParams();
  formData.append('username', email);
  formData.append('password', password);
  const response = await api.post('/api/auth/login', formData, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  });
  if (response.data.access_token) {
    localStorage.setItem('token', response.data.access_token);
  }
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get('/api/auth/me');
  return response.data;
};

export const updateProfile = async (profileData) => {
  const response = await api.put('/api/auth/profile', profileData);
  return response.data;
};

export const submitQuiz = async (answers) => {
  const response = await api.post('/api/quiz/submit', { answers });
  return response.data;
};

export const getCareerResults = async (answers) => {
  const response = await api.post('/api/ai/career-match', { answers });
  return response.data;
};

export const getDashboard = async () => {
  const response = await api.get('/api/dashboard');
  return response.data;
};

export const getAdminAnalytics = async () => {
  const response = await api.get('/api/admin/analytics');
  return response.data;
};

export const getAdminUsers = async () => {
  const response = await api.get('/api/admin/users');
  return response.data;
};

export const deleteUser = async (userId) => {
  const response = await api.delete(`/api/admin/users/${userId}`);
  return response.data;
};

export const getAdminQuizzes = async () => {
  const response = await api.get('/api/admin/quizzes');
  return response.data;
};

export const deleteQuiz = async (quizId) => {
  const response = await api.delete(`/api/admin/quiz/${quizId}`);
  return response.data;
};

export const getAdminCareerMatches = async () => {
  const response = await api.get('/api/admin/career-matches');
  return response.data;
};

export const deleteCareerMatch = async (matchId) => {
  const response = await api.delete(`/api/admin/career-match/${matchId}`);
  return response.data;
};

export const logout = () => {
  localStorage.removeItem('token');
};

export default api;
