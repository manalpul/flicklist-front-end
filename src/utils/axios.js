import axios from 'axios';

const api = axios.create({
  baseURL: 'https://flicklist.multiade.net/', // Set your backend URL
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor (Optional: Add Authorization Token)
api.interceptors.request.use(config => {
  const token = sessionStorage.getItem('token'); // Get token from storage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, error => Promise.reject(error));

// Response Interceptor (Optional: Handle Errors Globally)
api.interceptors.response.use(response => response, error => {
  if (error.response?.status === 401) {
    console.error('Unauthorized! Redirect to login.');
  }
  return Promise.reject(error);
});

export default api;
