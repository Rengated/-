import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const axiosConfig: AxiosRequestConfig = {
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
};

const axiosInstance: AxiosInstance = axios.create(axiosConfig);

 
axiosInstance.interceptors.request.use(
  (config) => {
 
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

 
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
 
    if (error.response?.status === 401) {
 
      console.error('Unauthorized access - redirecting to login');
    }
    if (error.response?.status === 403) {
 
      console.error('Forbidden access');
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
