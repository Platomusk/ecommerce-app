import axios from 'axios';
import { 
  AuthResponse, 
  Product, 
  ProductsResponse, 
  Order, 
  User 
} from '../types';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: async (name: string, email: string, password: string): Promise<AuthResponse> => {
    const { data } = await api.post('/auth/register', { name, email, password });
    if (data.token) {
      localStorage.setItem('token', data.token);
    }
    return data;
  },
  
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const { data } = await api.post('/auth/login', { email, password });
    if (data.token) {
      localStorage.setItem('token', data.token);
    }
    return data;
  },
  
  getMe: async (): Promise<User> => {
    const { data } = await api.get('/auth/me');
    return data;
  },
  
  logout: () => {
    localStorage.removeItem('token');
  },
};

// Products API
export const productAPI = {
  getProducts: async (
    keyword: string = '', 
    pageNumber: number = 1,
    category: string = ''
  ): Promise<ProductsResponse> => {
    const params = new URLSearchParams();
    if (keyword) params.append('keyword', keyword);
    if (pageNumber) params.append('pageNumber', pageNumber.toString());
    if (category) params.append('category', category);
    
    const { data } = await api.get(`/products?${params.toString()}`);
    return data;
  },
  
  getProductById: async (id: string): Promise<Product> => {
    const { data } = await api.get(`/products/${id}`);
    return data;
  },
  
  createProduct: async (product: Partial<Product>): Promise<Product> => {
    const { data } = await api.post('/products', product);
    return data;
  },
  
  updateProduct: async (id: string, product: Partial<Product>): Promise<Product> => {
    const { data } = await api.put(`/products/${id}`, product);
    return data;
  },
  
  deleteProduct: async (id: string): Promise<void> => {
    await api.delete(`/products/${id}`);
  },
  
  getCategories: async (): Promise<string[]> => {
    const { data } = await api.get('/products/categories');
    return data;
  },
};

// Orders API
export const orderAPI = {
  createOrder: async (order: {
    orderItems: any[];
    shippingAddress: any;
    paymentMethod: string;
    itemsPrice: number;
    taxPrice: number;
    shippingPrice: number;
    totalPrice: number;
  }): Promise<Order> => {
    const { data } = await api.post('/orders', order);
    return data;
  },
  
  getOrderById: async (id: string): Promise<Order> => {
    const { data } = await api.get(`/orders/${id}`);
    return data;
  },
  
  getMyOrders: async (): Promise<Order[]> => {
    const { data } = await api.get('/orders/myorders');
    return data;
  },
  
  getOrders: async (): Promise<Order[]> => {
    const { data } = await api.get('/orders');
    return data;
  },
  
  updateOrderToPaid: async (id: string, paymentResult: any): Promise<Order> => {
    const { data } = await api.put(`/orders/${id}/pay`, paymentResult);
    return data;
  },
};

export default api;
