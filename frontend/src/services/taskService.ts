import axios from 'axios';
import type { Task } from '../types/task';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1/tasks';

export interface PaginatedResponse {
  content: Task[];
  totalPages: number;
}

export const fetchTasks = async (status: string = '', keyword: string = '', page: number = 0, size: number = 10): Promise<PaginatedResponse> => {
  const statusParam = status ? `status=${status}&` : '';
  const keywordParam = keyword ? `keyword=${encodeURIComponent(keyword)}&` : '';
  const response = await axios.get(`${API_URL}?${statusParam}${keywordParam}page=${page}&size=${size}`);
  return {
    content: response.data.content,
    totalPages: response.data.totalPages
  };
};

export const createTask = async (title: string, description: string): Promise<Task> => {
  const response = await axios.post(API_URL, { title, description });
  return response.data;
};

export const updateTask = async (id: number, title: string, description: string): Promise<Task> => {
  const response = await axios.put(`${API_URL}/${id}`, { title, description });
  return response.data;
};

export const toggleTaskStatus = async (id: number, currentStatus: string): Promise<void> => {
  const newStatus = currentStatus === 'PENDING' ? 'COMPLETED' : 'PENDING';
  await axios.patch(`${API_URL}/${id}/status`, { status: newStatus });
};

export const deleteTask = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};
