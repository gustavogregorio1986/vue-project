import axios from 'axios';
const API = 'http://localhost:3000/produtos';

export const getProdutos = () => axios.get(API);
export const createProduto = (data) => axios.post(API, data);