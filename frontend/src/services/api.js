import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3001',
    withCredentials: true, // enviar cookies com as requisições
});

export default api;