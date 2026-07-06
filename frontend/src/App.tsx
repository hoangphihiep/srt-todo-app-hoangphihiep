import { useEffect, useState } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import type { Task } from './types/task';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import * as api from './services/taskService';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const loadTasks = async () => {
    try {
      const data = await api.fetchTasks();
      setTasks(data);
    } catch (error) {
      toast.error('Lỗi khi tải dữ liệu từ Server!');
      console.error(error);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAddTask = async (title: string, description: string) => {
    try {
      await api.createTask(title, description);
      toast.success('Thêm công việc thành công!');
      loadTasks();
    } catch (error) {
      toast.error('Thêm thất bại!');
      throw error;
    }
  };

  const handleToggleStatus = async (id: number, currentStatus: string) => {
    try {
      await api.toggleTaskStatus(id, currentStatus);
      toast.success('Đã cập nhật trạng thái!');
      loadTasks();
    } catch (error) {
      toast.error('Lỗi khi cập nhật trạng thái!');
      console.error(error);
    }
  };

  const handleDeleteTask = async (id: number) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa công việc này?')) return;
    try {
      await api.deleteTask(id);
      toast.success('Đã xóa công việc!');
      loadTasks();
    } catch (error) {
      toast.error('Lỗi khi xóa công việc!');
      console.error(error);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
      <Toaster position="top-right" />
      
      <h2>✅ Quản lý Công việc (SRT Test)</h2>
      
      <TaskForm onAdd={handleAddTask} />
      
      <TaskList 
        tasks={tasks} 
        onToggleStatus={handleToggleStatus} 
        onDelete={handleDeleteTask} 
      />
    </div>
  );
}

export default App;