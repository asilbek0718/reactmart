// src/api/axiosConfig.js
import axios from 'axios';


//  Axios Instance 
const api = axios.create({
    baseURL: 'https://fakestoreapi.com',
    timeout: 10000,
    headers: { 'Content-Type': 'application/json' },
});


//  Request Interceptor 
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) config.headers.Authorization = `Bearer ${token}`;
        return config;
    },
    (error) => Promise.reject(error)
);


//  Response Interceptor 
api.interceptors.response.use(
    (response) => response.data,
    (error) => {
        const message = error.response?.data?.message || 'Xato yuz berdi';
        return Promise.reject(new Error(message));
    }
);


//  Products API 
export const getAllProducts = (limit = 20) =>
    api.get(`/products?limit=${limit}`);

export const getProductById = (id) =>
    api.get(`/products/${id}`);

export const getProductsByCategory = (category) =>
    api.get(`/products/category/${encodeURIComponent(category)}`);

export const getCategories = () =>
    api.get('/products/categories');

export const searchProducts = async (query) => {
    const products = await api.get('/products'); 
    return products.filter(p =>
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
    );
};



// Auth API
export const loginUser = (credentials) =>
    api.post('/auth/login', credentials);
export default api;