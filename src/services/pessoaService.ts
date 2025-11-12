import axios from 'axios';
const API = 'http://localhost:3000/pessoas';

export const getPessoas = () => axios.get(API);
export const createPessoa = (data) => axios.post(API, data);
export const updatePessoa = (id, data) => axios.put(`${API}/${id}`, data);
export const deletePessoa = (id) => axios.delete(`${API}/${id}`);