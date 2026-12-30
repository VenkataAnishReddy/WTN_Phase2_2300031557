import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/students';

const client = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 8000,
});

export const getStudents = () => client.get('').then((r) => r.data);
export const createStudent = (payload) => client.post('', payload).then((r) => r.data);
export const updateStudent = (id, payload) => client.put(`/${id}`, payload).then((r) => r.data);
export const deleteStudent = (id) => client.delete(`/${id}`);