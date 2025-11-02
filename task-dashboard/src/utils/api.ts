import axios from 'axios';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchUsers = async () => {
  const response = await api.get('/users');
  return response.data;
};

export const fetchTodos = async () => {
  const response = await api.get('/todos');
  return response.data;
};

export const fetchPosts = async () => {
  const response = await api.get('/posts');
  return response.data;
};
