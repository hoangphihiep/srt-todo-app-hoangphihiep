# 📝 SRT Todo App - Fullstack Project

Dự án quản lý công việc (Todo List) được xây dựng với Spring Boot (Backend) và React + TypeScript (Frontend).

## 🚀 Công nghệ sử dụng
- **Backend:** Java, Spring Boot, Spring Data JPA, MySQL, Lombok, Dotenv.
- **Frontend:** React, TypeScript, Vite, Axios, React Hot Toast.
- **Kiến trúc:** Phân tách rõ ràng Controller - Service - Repository, sử dụng DTO Pattern (Request/Response).

## ⚙️ Hướng dẫn cài đặt và chạy dự án

### 1. Khởi tạo Database
- Mở MySQL và tạo một database trống với tên: `todo_db`
  ```sql
  CREATE DATABASE todo_db;
  ```

### 2. Thiết lập Backend
Di chuyển vào thư mục gốc của backend.

Tạo file `.env` dựa trên file `.env.example` và điền cấu hình MySQL của bạn:
```properties
DB_URL=jdbc:mysql://localhost:3306/todo_db
DB_USERNAME=root
DB_PASSWORD=mật_khẩu_của_bạn
```

Mở thư mục backend bằng IDE (IntelliJ/Eclipse/VS Code) và chạy file `BackendApplication.java`.
API sẽ chạy tại: `http://localhost:8080`

### 3. Thiết lập Frontend
Mở Terminal mới, di chuyển vào thư mục frontend:
```bash
cd frontend
```

Cài đặt các thư viện cần thiết:
```bash
npm install
```

Khởi động ứng dụng:
```bash
npm run dev
```
Truy cập giao diện tại: `http://localhost:5173`
