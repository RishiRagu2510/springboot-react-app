import axios from 'axios';
const BASE_URL = 'http://localhost:8080/api/students';

export const getStudents = (search = '') => axios.get(`${BASE_URL}?search=${search}`);
export const addStudent = (student) => axios.post(BASE_URL, student);
export const updateStudent = (id, student) => axios.put(`${BASE_URL}/${id}`, student);
export const deleteStudent = (id) => axios.delete(`${BASE_URL}/${id}`);
