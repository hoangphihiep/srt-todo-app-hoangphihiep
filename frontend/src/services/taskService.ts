import axios from 'axios';
import type { Task, TaskRequest } from '../types/task';

const API_URL = 'http://localhost:8080/api/v1/tasks';

export const fetchTasks = async (): Promise<Task[]> => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createTask = async (title: string): Promise<Task> => {
  const response = await axios.post(API_URL, { title, description: '' });
  return response.data;
};

export const toggleTaskStatus = async (id: number, currentStatus: string): Promise<void> => {
  const newStatus = currentStatus === 'PENDING' ? 'COMPLETED' : 'PENDING';
  await axios.patch(`${API_URL}/${id}/status`, { status: newStatus });
};

export const deleteTask = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};
