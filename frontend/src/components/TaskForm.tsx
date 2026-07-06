import React, { useState } from 'react';
import { toast } from 'react-hot-toast';

interface TaskFormProps {
  onAdd: (title: string) => Promise<void>;
}

export const TaskForm: React.FC<TaskFormProps> = ({ onAdd }) => {
  const [title, setTitle] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error('Vui lòng nhập tên công việc!');
      return;
    }

    try {
      await onAdd(title);
      setTitle('');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Bạn muốn làm gì hôm nay?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ flex: 1, padding: '10px', fontSize: '16px' }}
      />
      <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer' }}>
        Thêm
      </button>
    </form>
  );
};
