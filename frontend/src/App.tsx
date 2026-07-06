import { useEffect, useState } from 'react';
import axios from 'axios';
import { Toaster, toast } from 'react-hot-toast';
import type { Task } from './types/task';

const API_URL = 'http://localhost:8080/api/v1/tasks';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      toast.error('Lỗi khi tải dữ liệu từ Server!');
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error('Vui lòng nhập tên công việc!');
      return;
    }

    try {
      await axios.post(API_URL, { title: title, description: '' });
      toast.success('Thêm công việc thành công!');
      setTitle('');
      fetchTasks();
    } catch (error) {
      toast.error('Thêm thất bại!');
      console.error(error);
    }
  };

  const handleToggleStatus = async (id: number, currentStatus: string) => {
    const newStatus = currentStatus === 'PENDING' ? 'COMPLETED' : 'PENDING';
    try {
      await axios.patch(`${API_URL}/${id}/status`, { status: newStatus });
      toast.success('Đã cập nhật trạng thái!');
      fetchTasks(); // Tải lại danh sách
    } catch (error) {
      toast.error('Lỗi khi cập nhật trạng thái!');
      console.error(error);
    }
  };

  const handleDeleteTask = async (id: number) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa công việc này?')) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      toast.success('Đã xóa công việc!');
      fetchTasks(); // Tải lại danh sách
    } catch (error) {
      toast.error('Lỗi khi xóa công việc!');
      console.error(error);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', fontFamily: 'sans-serif' }}>
      <Toaster position="top-right" />

      <h2>✅ Quản lý Công việc (SRT Test)</h2>

      <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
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

      {tasks.length === 0 ? (
        <p style={{ color: 'gray' }}>Chưa có công việc nào. Hãy thêm mới nhé!</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {tasks.map((task) => (
            <li
              key={task.id}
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
              </div>

              {/* Cụm nút bấm Update và Delete */}
              <div style={{ display: 'flex', gap: '5px' }}>
                <button
                  onClick={() => handleToggleStatus(task.id, task.status)}
                  style={{ cursor: 'pointer', padding: '6px 10px', backgroundColor: '#e2e8f0', border: 'none', borderRadius: '4px' }}
                >
                  {task.status === 'PENDING' ? '✔️ Hoàn thành' : '⏪ Hủy'}
                </button>
                <button
                  onClick={() => handleDeleteTask(task.id)}
                  style={{ cursor: 'pointer', padding: '6px 10px', backgroundColor: '#ff4d4f', color: 'white', border: 'none', borderRadius: '4px' }}
                >
                  🗑️ Xóa
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;