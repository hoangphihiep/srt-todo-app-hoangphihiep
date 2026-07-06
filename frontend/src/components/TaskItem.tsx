import React from 'react';
import type { Task } from '../types/task';

interface TaskItemProps {
  task: Task;
  onToggleStatus: (id: number, currentStatus: string) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleStatus, onDelete }) => {
  return (
    <li
      style={{
        padding: '15px',
        border: '1px solid #ddd',
        marginBottom: '10px',
        borderRadius: '5px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}
    >
      <div>
        <strong style={{ textDecoration: task.status === 'COMPLETED' ? 'line-through' : 'none' }}>
          {task.title}
        </strong>
        <span style={{
          marginLeft: '10px',
          fontSize: '12px',
          backgroundColor: task.status === 'COMPLETED' ? '#d4edda' : '#fff3cd',
          padding: '3px 8px',
          borderRadius: '10px'
        }}>
          {task.status}
        </span>
        {task.description && (
          <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: '#666' }}>
            {task.description}
          </p>
        )}
      </div>

      <div style={{ display: 'flex', gap: '5px' }}>
        <button
          onClick={() => onToggleStatus(task.id, task.status)}
          style={{ cursor: 'pointer', padding: '6px 10px', backgroundColor: '#e2e8f0', border: 'none', borderRadius: '4px' }}
        >
          {task.status === 'PENDING' ? '✔️ Hoàn thành' : '⏪ Hủy'}
        </button>
        <button
          onClick={() => onDelete(task.id)}
          style={{ cursor: 'pointer', padding: '6px 10px', backgroundColor: '#ff4d4f', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          🗑️ Xóa
        </button>
      </div>
    </li>
  );
};
