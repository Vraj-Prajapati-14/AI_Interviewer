import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
  refreshToken: () => api.post('/auth/refresh'),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) => api.post('/auth/reset-password', { token, password }),
};

// User API calls
export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  changePassword: (data) => api.put('/users/password', data),
  deleteAccount: () => api.delete('/users/account'),
  getDashboard: () => api.get('/users/dashboard'),
  getNotifications: () => api.get('/users/notifications'),
};

// Interview API calls
export const interviewAPI = {
  create: (data) => api.post('/interviews', data),
  getAll: (params) => api.get('/interviews', { params }),
  getById: (id) => api.get(`/interviews/${id}`),
  update: (id, data) => api.put(`/interviews/${id}`, data),
  delete: (id) => api.delete(`/interviews/${id}`),
  start: (id) => api.post(`/interviews/${id}/start`),
  end: (id) => api.post(`/interviews/${id}/end`),
  getReport: (id) => api.get(`/interviews/${id}/report`),
};

// Question API calls
export const questionAPI = {
  create: (data) => api.post('/questions', data),
  getAll: (params) => api.get('/questions', { params }),
  getById: (id) => api.get(`/questions/${id}`),
  update: (id, data) => api.put(`/questions/${id}`, data),
  delete: (id) => api.delete(`/questions/${id}`),
  bulkCreate: (data) => api.post('/questions/bulk', data),
  import: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/questions/import', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  export: (params) => api.get('/questions/export', { params, responseType: 'blob' }),
};

// AI Generator API calls
export const aiGeneratorAPI = {
  generate: (data) => api.post('/ai-generator/generate', data),
  getHistory: (params) => api.get('/ai-generator/history', { params }),
  save: (data) => api.post('/ai-generator/save', data),
  getTemplates: () => api.get('/ai-generator/templates'),
  createTemplate: (data) => api.post('/ai-generator/templates', data),
  updateTemplate: (id, data) => api.put(`/ai-generator/templates/${id}`, data),
  deleteTemplate: (id) => api.delete(`/ai-generator/templates/${id}`),
  analyze: (data) => api.post('/ai-generator/analyze', data),
};

// Video Call API calls
export const videoCallAPI = {
  createRoom: (data) => api.post('/video-call/rooms', data),
  joinRoom: (roomId, data) => api.post(`/video-call/rooms/${roomId}/join`, data),
  leaveRoom: (roomId) => api.post(`/video-call/rooms/${roomId}/leave`),
  getRoomInfo: (roomId) => api.get(`/video-call/rooms/${roomId}`),
  startRecording: (roomId) => api.post(`/video-call/rooms/${roomId}/record`),
  stopRecording: (roomId) => api.post(`/video-call/rooms/${roomId}/stop-record`),
  getRecording: (roomId) => api.get(`/video-call/rooms/${roomId}/recording`),
  getToken: (data) => api.post('/video-call/token', data),
};

// Subscription API calls
export const subscriptionAPI = {
  create: (data) => api.post('/subscriptions', data),
  getAll: () => api.get('/subscriptions'),
  getById: (id) => api.get(`/subscriptions/${id}`),
  update: (id, data) => api.put(`/subscriptions/${id}`, data),
  cancel: (id) => api.delete(`/subscriptions/${id}`),
  getPlans: () => api.get('/subscriptions/plans'),
  getUsage: () => api.get('/subscriptions/usage'),
};

export default api;
