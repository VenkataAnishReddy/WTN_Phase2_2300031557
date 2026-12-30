import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:9100/api',
  timeout: 4500,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('shopease_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
