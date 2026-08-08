
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL ;

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true'
  },
});


apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('admin_jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default apiClient;