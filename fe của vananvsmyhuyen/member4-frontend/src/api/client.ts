import axios from 'axios'; import { useAuth } from '../store/auth';
export const api = axios.create({baseURL:import.meta.env.VITE_API_BASE_URL || '/api', timeout:30000});
api.interceptors.request.use(config=>{const token=useAuth.getState().token;if(token) config.headers.Authorization=`Bearer ${token}`;return config;});
api.interceptors.response.use(r=>r,async error=>{if(error.response?.status===401){useAuth.getState().logout();}return Promise.reject(error);});
export const demoMode = import.meta.env.VITE_DEMO_MODE !== 'false';
