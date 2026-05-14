import axios from 'axios';

const api = axios.create({ baseURL: '' });

// Teachers
export const getTeachers = (params) => api.get('/teachers', { params });
export const createTeacher = (data) => api.post('/teachers', data);

// Teacher Positions
export const getTeacherPositions = () => api.get('/teacher-positions');
export const createTeacherPosition = (data) => api.post('/teacher-positions', data);
