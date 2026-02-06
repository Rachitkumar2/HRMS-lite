import axios from 'axios';

const api = axios.create({
    baseURL:'https://hrms-lite-kkyx.onrender.com/'
});

export default api;
