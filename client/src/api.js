import axios from 'axios';
const api = axios.create({ baseURL: '/api', withCredentials: true });
api.interceptors.response.use(r => r, error => {
  if (error.response?.status === 401 && !window.location.pathname.includes('/login') && !window.location.pathname.includes('/signup')) window.dispatchEvent(new Event('ucms:unauthorized'));
  return Promise.reject(error);
});
export default api;
