import axios from 'axios';

// Base URL of our backend REST API (trim any trailing slash)
const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api/applications'
).replace(/\/+$/, '');

// Create a reusable Axios client
const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// GET all applications (optional search & status filters)
export const getApplications = async (params = {}) => {
  const response = await api.get('', { params });
  return response.data;
};

// POST a new internship application
export const createApplication = async (applicationData) => {
  const response = await api.post('', applicationData);
  return response.data;
};

// PUT (update) an existing application by its MongoDB _id
export const updateApplication = async (id, applicationData) => {
  const response = await api.put(`/${id}`, applicationData);
  return response.data;
};

// DELETE an application by its MongoDB _id
export const deleteApplication = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};
