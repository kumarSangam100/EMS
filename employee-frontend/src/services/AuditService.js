import axios from 'axios';

const BASE_URL = `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081'}/api/audit`;

const AuditService = {
    getAll: () => axios.get(BASE_URL)
};

export default AuditService;
