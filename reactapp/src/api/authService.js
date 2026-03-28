import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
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

export const login = async (email, password) => {
  // Demo mode - always successful login
  console.log('Demo login for:', email);
  
  const demoUser = {
    id: 1,
    name: email.split('@')[0] || 'Demo User',
    email: email,
    role: 'AUTHOR'
  };
  
  localStorage.setItem('token', 'demo-token-123');
  localStorage.setItem('user', JSON.stringify(demoUser));
  
  return {
    accessToken: 'demo-token-123',
    user: demoUser
  };
};

export const register = async (name, email, password) => {
  try {
    console.log('Attempting registration with:', { name, email });
    const response = await api.post('/auth/register', { name, email, password });
    console.log('Registration response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Registration error:', error);
    console.error('Error response:', error.response?.data);
    const errorMessage = error.response?.data?.message || 
                        (typeof error.response?.data === 'string' ? error.response?.data : 'Registration failed');
    throw new Error(errorMessage);
  }
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const getCurrentUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};

export default api;