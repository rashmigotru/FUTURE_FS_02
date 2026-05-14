import axios from 'axios';

const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' });

API.interceptors.request.use((req) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user?.token) {
        req.headers.Authorization = `Bearer ${user.token}`;
    }
    return req;
});

export const login = (formData) => API.post('/auth/login', formData);
export const register = (formData) => API.post('/auth/register', formData);

export const fetchLeads = () => API.get('/leads');
export const fetchLead = (id) => API.get(`/leads/${id}`);
export const createLead = (newLead) => API.post('/leads', newLead);
export const updateLead = (id, updatedLead) => API.put(`/leads/${id}`, updatedLead);
export const deleteLead = (id) => API.delete(`/leads/${id}`);
export const fetchStats = () => API.get('/leads/stats');

export default API;
