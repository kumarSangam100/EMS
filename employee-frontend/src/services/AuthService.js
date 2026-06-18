import axios from 'axios';

const BASE_URL = `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081'}/api/auth`;

// Setup axios to send credentials (cookies)
axios.defaults.withCredentials = true;

const AuthService = {
    register: (data) => axios.post(`${BASE_URL}/register`, data),
    login: (email, password, role) => axios.post(`${BASE_URL}/login`, { email, password, role }),
    logout: () => axios.post(`${BASE_URL}/logout`),
    getCurrentUser: () => axios.get(`${BASE_URL}/me`)
};

export default AuthService;
