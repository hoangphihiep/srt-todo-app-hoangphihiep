import { useEffect, useState } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import type { Task } from './types/task';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import * as api from './services/taskService';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const loadTasks = async () => {
    try {
      const data = await api.fetchTasks(filterStatus, searchKeyword, currentPage);
      setTasks(data.content);
      setTotalPages(data.totalPages);
    } catch (error) {
      toast.error('Lỗi khi tải dữ liệu từ Server!');
      console.error(error);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [filterStatus, searchKeyword, currentPage]);

  useEffect(() => {
    setCurrentPage(0);
  }, [filterStatus, searchKeyword]);

  const handleAddTask = async (title: string, description: string) => {
    try {
      await api.createTask(title, description);
      toast.success('Thêm công việc thành công!');
      loadTasks();
      setIsModalOpen(false);
    } catch (error) {
      toast.error('Thêm thất bại!');
      throw error;
    }
  };

  const handleUpdateTask = async (id: number, title: string, description: string) => {
    try {
      await api.updateTask(id, title, description);
      toast.success('Cập nhật công việc thành công!');
      loadTasks();
    } catch (error) {
      toast.error('Lỗi khi cập nhật công việc!');
      console.error(error);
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

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ margin: 0 }}>Quản lý Công việc</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          ➕ Thêm mới
        </button>
      </div>

      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', width: '90%', maxWidth: '500px', position: 'relative' }}>
            <button
              onClick={() => setIsModalOpen(false)}
              style={{ position: 'absolute', top: '10px', right: '10px', background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#666' }}
            >
              ✖
            </button>
            <h3 style={{ marginTop: 0, marginBottom: '20px' }}>Thêm công việc mới</h3>
            <TaskForm onAdd={handleAddTask} />
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
        <input 
          type="text" 
          placeholder="🔍 Tìm kiếm công việc..." 
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
          style={{ flex: 1, padding: '8px 15px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '14px' }}
        />
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button
          onClick={() => setFilterStatus('')}
          style={{ padding: '8px 15px', borderRadius: '4px', cursor: 'pointer', border: '1px solid #ccc', backgroundColor: filterStatus === '' ? '#007bff' : '#fff', color: filterStatus === '' ? '#fff' : '#000' }}
        >
          Tất cả
        </button>
        <button
          onClick={() => setFilterStatus('PENDING')}
          style={{ padding: '8px 15px', borderRadius: '4px', cursor: 'pointer', border: '1px solid #ccc', backgroundColor: filterStatus === 'PENDING' ? '#007bff' : '#fff', color: filterStatus === 'PENDING' ? '#fff' : '#000' }}
        >
          Đang chờ
        </button>
        <button
          onClick={() => setFilterStatus('COMPLETED')}
          style={{ padding: '8px 15px', borderRadius: '4px', cursor: 'pointer', border: '1px solid #ccc', backgroundColor: filterStatus === 'COMPLETED' ? '#007bff' : '#fff', color: filterStatus === 'COMPLETED' ? '#fff' : '#000' }}
        >
          Đã xong
        </button>
      </div>

      <TaskList
        tasks={tasks}
        onToggleStatus={handleToggleStatus}
        onDelete={handleDeleteTask}
        onUpdate={handleUpdateTask}
      />

      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
          <button 
            onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
            disabled={currentPage === 0}
            style={{ padding: '8px 12px', cursor: currentPage === 0 ? 'not-allowed' : 'pointer', borderRadius: '4px', border: '1px solid #ddd', background: '#fff', color: currentPage === 0 ? '#aaa' : '#000' }}
          >
            ◀ Trước
          </button>
          
          <span style={{ padding: '8px 12px', fontSize: '14px', alignSelf: 'center' }}>Trang {currentPage + 1} / {totalPages}</span>
          
          <button 
            onClick={() => setCurrentPage(p => Math.min(totalPages - 1, p + 1))}
            disabled={currentPage === totalPages - 1}
            style={{ padding: '8px 12px', cursor: currentPage === totalPages - 1 ? 'not-allowed' : 'pointer', borderRadius: '4px', border: '1px solid #ddd', background: '#fff', color: currentPage === totalPages - 1 ? '#aaa' : '#000' }}
          >
            Sau ▶
          </button>
        </div>
      )}
    </div>
  );
}

export default App;