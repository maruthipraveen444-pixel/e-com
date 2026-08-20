import api from './api';

export const getAllUsers = async (params = {}) => {
  const { data } = await api.get('/users', { params });
  return data;
};

export const getUserById = async (id) => {
  const { data } = await api.get(`/users/${id}`);
  return data;
};

export const getUserOrders = async (id) => {
  const { data } = await api.get(`/users/${id}/orders`);
  return data;
};

export const getDashboardStats = async () => {
  const { data } = await api.get('/users/stats');
  return data;
};
