import React from 'react';
import type { Task } from '../types/task';
import { TaskItem } from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onToggleStatus: (id: number, currentStatus: string) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

export const TaskList: React.FC<TaskListProps> = ({ tasks, onToggleStatus, onDelete }) => {
  if (tasks.length === 0) {
    return <p style={{ color: 'gray' }}>Chưa có công việc nào. Hãy thêm mới nhé!</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {tasks.map((task) => (
        <TaskItem 
          key={task.id} 
          task={task} 
          onToggleStatus={onToggleStatus} 
          onDelete={onDelete} 
        />
      ))}
    </ul>
  );
};
