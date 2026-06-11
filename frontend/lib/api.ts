// frontend/lib/api.ts
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000',
  withCredentials: true, // Send HTTP-only cookies on every request
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor — handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redirect to login if token expired
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (email: string, password: string) =>
    api.post('/api/auth/register', { email, password }),
  login: (email: string, password: string) =>
    api.post('/api/auth/login', { email, password }),
  logout: () => api.post('/api/auth/logout'),
  getMe: () => api.get('/api/auth/me'),
};

// Character API
export const characterAPI = {
  upload: (formData: FormData) =>
    api.post('/api/character/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getMyCharacter: () => api.get('/api/character/me'),
};

// Generation API
export const generateAPI = {
  getConfig: () => api.get('/api/generate/config'),
  generate: (payload: {
    niche: string;
    outfit: string;
    location: string;
    mood: string;
    lighting: string;
    cameraAngle: string;
  }) => api.post('/api/generate', payload),
  getHistory: () => api.get('/api/generate/history'),
};

export default api;
