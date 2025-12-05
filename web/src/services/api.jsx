import axios from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Criar instância do axios
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token de autenticação
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('nebula_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratar respostas e erros
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const message = error.response?.data?.message || 'Erro inesperado';
    
    // Se token expirou, redirecionar para login
    if (error.response?.status === 401) {
      localStorage.removeItem('nebula_token');
      localStorage.removeItem('nebula_user');
      window.location.href = '/login';
      return Promise.reject(error);
    }
    
    // Mostrar toast de erro
    if (error.response?.status !== 402) { // Não mostrar toast para erro de créditos
      toast.error(message);
    }
    
    return Promise.reject(error);
  }
);

// Serviços de autenticação
export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/me'),
  updateProfile: (data) => api.patch('/auth/update-profile', data),
  updatePassword: (data) => api.patch('/auth/update-password', data),
  forgotPassword: (data) => api.post('/auth/forgot-password', data),
  resetPassword: (data) => api.post('/auth/reset-password', data),
};

// Serviços de tarefas
export const taskService = {
  getTasks: (params) => api.get('/tasks', { params }),
  getTask: (id) => api.get(`/tasks/${id}`),
  createTask: (data) => api.post('/tasks', data),
  cancelTask: (id) => api.patch(`/tasks/${id}/cancel`),
  submitFeedback: (id, data) => api.post(`/tasks/${id}/feedback`, data),
  getStats: () => api.get('/tasks/stats'),
};

// Serviços gerais
export const generalService = {
  getPlans: () => api.get('/plans'),
  healthCheck: () => api.get('/health'),
};

export default api;