import axios from "axios";

const BASE_URL = `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081'}/api/employees`;

const EmployeeService = {
  getAll: () => axios.get(BASE_URL),
  search: (page, size, keyword) => axios.get(`${BASE_URL}/search?page=${page}&size=${size}&keyword=${keyword}`),
  getById: (id) => axios.get(`${BASE_URL}/${id}`),
  create: (data) => axios.post(BASE_URL, data),
  update: (id, data) => axios.put(`${BASE_URL}/${id}`, data),
  delete: (id) => axios.delete(`${BASE_URL}/${id}`),
};

export default EmployeeService;