import React, { useState } from 'react';
import { toast } from 'react-hot-toast';

interface TaskFormProps {
  onAdd: (title: string, description: string) => Promise<void>;
}

export const TaskForm: React.FC<TaskFormProps> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error('Vui lòng nhập tên công việc!');
      return;
    }

    try {
      await onAdd(title, description);
      setTitle('');
      setDescription('');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Bạn muốn làm gì hôm nay? (Bắt buộc)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ padding: '10px', fontSize: '16px' }}
      />
      <textarea
        placeholder="Mô tả chi tiết công việc (Không bắt buộc)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ padding: '10px', fontSize: '14px', minHeight: '60px', fontFamily: 'inherit' }}
      />
      <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer', alignSelf: 'flex-start', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
        Thêm công việc
      </button>
    </form>
  );
};
