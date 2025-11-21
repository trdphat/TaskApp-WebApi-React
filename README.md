# Bài tập Web API + React – Ứng dụng Quản lý Task cá nhân

## 1. Giới thiệu

Ứng dụng cho phép quản lý các công việc (task) cá nhân:

- Thêm task mới với tên và ngày hết hạn (due-date)
- Cập nhật nội dung và trạng thái task
- Xóa task
- Lọc theo trạng thái: **Tất cả / Đang làm / Hoàn thành**

Kiến trúc chia làm 2 phần:

- **Backend**: ASP.NET Core Web API (.NET 8) + Entity Framework Core + MySQL
- **Frontend**: React (Vite) + Axios

Cấu trúc thư mục:

```text
TaskApp/
 ├─ TaskApi/        // Web API (.NET)
 └─ task-client/    // React client
```

---

## 2. Yêu cầu môi trường

### Backend

- .NET 8 SDK
- MySQL Server 8.x
- Một client để thao tác DB (MySQL Workbench, hoặc CLI)

### Frontend

- Node.js (khuyến nghị >= 18)
- npm

---

## 3. Cấu hình database MySQL

### 3.1. Tạo database & bảng

Kết nối vào MySQL và chạy script:

```sql
CREATE DATABASE IF NOT EXISTS taskmanager;
USE taskmanager;

CREATE TABLE IF NOT EXISTS Tasks (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    Title VARCHAR(255) NOT NULL,
    DueDate DATE NOT NULL,
    Status ENUM('Doing', 'Done') NOT NULL DEFAULT 'Doing'
);
```

### 3.2. Connection string

Trong `TaskApi/appsettings.json`, chỉnh lại `DefaultConnection` cho đúng thông tin MySQL đang sử dụng:

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=localhost;Database=taskmanager;User=root;Password=root;Port=3306;"
}
```

- User tự đổi user và password lại cho đúng với database cần kết nối
- Nếu MySQL chạy port khác 3306 thì thay lại cho đúng.

---

## 4. Backend – ASP.NET Core Web API (TaskApi)

### 4.1. Cài package

Trong thư mục `TaskApi`:

```bash
cd TaskApi
dotnet restore
```

Các package chính sử dụng trong project:

- `Pomelo.EntityFrameworkCore.MySql`
- `Microsoft.EntityFrameworkCore.Design` (version 9.0.0 để tương thích với Pomelo 9.x)
- `Swashbuckle.AspNetCore` (Swagger)

### 4.2. Chạy API

Tại thư mục `TaskApi`:

```bash
dotnet run
```

Sau khi chạy thành công, console sẽ hiển thị dạng:

```text
Now listening on: http://localhost:5056
Now listening on: https://localhost:7056
```

Trong README này giả sử API chạy ở:

- **HTTP**: `http://localhost:5056`
- **HTTPS**: `https://localhost:7056`

Nếu máy tự sinh port khác thì dùng port đó thay cho 5056 ở các bước phía dưới.

### 4.3. Kiểm tra nhanh bằng Swagger

Sau khi `dotnet run`, mở trình duyệt:

```text
http://localhost:5056/swagger
```

Tại đây có thể test thử:

- `GET /api/Tasks` – lấy danh sách task
- `POST /api/Tasks` – thêm task mới  

Ví dụ body:

```json
{
  "title": "Test API",
  "dueDate": "2025-12-01T00:00:00Z"
}
```

Trạng thái `Status` mặc định là `"Doing"`.

---

## 5. Frontend – React (Vite) (thư mục `task-client`)

### 5.1. Cài thư viện

Tại thư mục `task-client`:

```bash
cd task-client
npm install
npm install axios
```

### 5.2. Cấu hình endpoint API bằng biến môi trường (.env)

Có thể cấu hình base URL của API qua file `.env` trong thư mục `task-client` (tùy chọn):

Tạo file `task-client/.env`:

```env
VITE_API_BASE_URL=http://localhost:5056/api
```

Trong code có thể đọc lại:

```js
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});
```

Trong bản nộp hiện tại cũng có thể set thẳng chuỗi base URL trong `src/api.js` nếu muốn đơn giản:

```js
const api = axios.create({
  baseURL: "http://localhost:5056/api",
});
```

### 5.3. Chạy frontend

Tại thư mục `task-client`:

```bash
npm run dev
```

Vite sẽ in ra địa chỉ, ví dụ:

```text
Local:   http://localhost:5173/
```

Mở trình duyệt vào `http://localhost:5173` để sử dụng giao diện.

Lưu ý: cần để API (TaskApi) chạy song song bằng `dotnet run` thì frontend mới gọi được dữ liệu.

---

## 6. Tóm tắt cách chạy (step-by-step)

1. **Khởi tạo database:**

   - Mở MySQL Workbench (hoặc CLI)  
   - Chạy script tạo DB & bảng trong phần 3.1

2. **Cấu hình connection string:**

   - Mở `TaskApi/appsettings.json`
   - Chỉnh `DefaultConnection` cho đúng thông tin MySQL

3. **Chạy backend:**

   ```bash
   cd TaskApi
   dotnet run
   ```

   Ghi nhận port HTTP đang chạy (ví dụ `http://localhost:5056`).

4. **Cấu hình frontend:**

   - Cách 1 (dùng .env): tạo `task-client/.env` với:

     ```env
     VITE_API_BASE_URL=http://localhost:5056/api
     ```

   - Cách 2 (nhanh): chỉnh trực tiếp `baseURL` trong `task-client/src/api.js` cho khớp.

5. **Chạy frontend:**

   ```bash
   cd task-client
   npm install   #
   npm run dev
   ```

6. **Sử dụng:**

   - Mở `http://localhost:5173` để thao tác giao diện
   - Backend Swagger: `http://localhost:5056/swagger`

---


