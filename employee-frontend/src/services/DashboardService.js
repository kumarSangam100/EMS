import axios from 'axios';

const BASE_URL = `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081'}/api/dashboard`;

const DashboardService = {
    getStats: () => axios.get(`${BASE_URL}/stats`)
};

export default DashboardService;
