# QUẢN LÝ CÔNG VIỆC – QUANLYCV

## 1. Giới thiệu
Xây dựng hệ thống API quản lý công việc hằng ngày bằng **Node.js, Express và MongoDB**. Hệ thống hỗ trợ thêm, xem, cập nhật, xóa và lọc công việc theo trạng thái, mức độ ưu tiên.

## 2. Công nghệ sử dụng
- Node.js, Express.js
- MongoDB, Mongoose
- Postman
- GitHub
- Render (triển khai ứng dụng)

## 3. Chức năng API

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | `/api/tasks` | Lấy danh sách công việc |
| GET | `/api/tasks/:id` | Xem chi tiết công việc |
| POST | `/api/tasks` | Thêm công việc |
| PUT | `/api/tasks/:id` | Cập nhật công việc |
| DELETE | `/api/tasks/:id` | Xóa công việc |
| GET | `/api/tasks?status=completed` | Lọc công việc đã hoàn thành |
| GET | `/api/tasks?priority=high` | Lọc công việc ưu tiên cao |

## 4. Cấu trúc thư mục

<img width="366" height="473" alt="image" src="https://github.com/user-attachments/assets/9a71fdeb-54cb-4f04-9315-e4b5537bc641" />


## 5. Các bước thực hiện

### Bước 1. Khởi tạo dự án

<img width="784" height="640" alt="image" src="https://github.com/user-attachments/assets/0b7db943-1de9-4ea7-a330-9d7cd2d324b6" />

<img width="806" height="194" alt="image" src="https://github.com/user-attachments/assets/959abb14-2159-4d16-82c6-dd36c923f7a4" />

<img width="791" height="190" alt="image" src="https://github.com/user-attachments/assets/39825817-59b2-407b-b17a-2a3fd9c04897" />

### Bước 2. Cấu hình kết nối MongoDB
Tạo file `.env` và cấu hình chuỗi kết nối MongoDB:

<img width="760" height="144" alt="image" src="https://github.com/user-attachments/assets/f6dcb69b-545c-4cb7-b145-6cec7a0a9b95" />

### Bước 3. Khởi chạy ứng dụng

<img width="801" height="327" alt="image" src="https://github.com/user-attachments/assets/56893beb-0c20-41ca-afb1-56e0acc3bcda" />

Địa chỉ kiểm tra: `http://localhost:3000`

### Bước 4. Kiểm thử API
Sử dụng Postman để kiểm tra các chức năng:
- Lấy danh sách và chi tiết công việc.
- Thêm công việc mới.
- Cập nhật thông tin công việc.
- Xóa công việc.
- Lọc theo trạng thái và mức độ ưu tiên.
- Kiểm tra dữ liệu không hợp lệ và các mã lỗi HTTP.

## 6. Hình ảnh minh chứng

### 6.1. Khởi tạo và cài đặt dự án

<img width="784" height="640" alt="image" src="https://github.com/user-attachments/assets/0b7db943-1de9-4ea7-a330-9d7cd2d324b6" />

<img width="806" height="194" alt="image" src="https://github.com/user-attachments/assets/959abb14-2159-4d16-82c6-dd36c923f7a4" />

<img width="791" height="190" alt="image" src="https://github.com/user-attachments/assets/39825817-59b2-407b-b17a-2a3fd9c04897" />

### 6.2. Cấu trúc thư mục

<img width="366" height="473" alt="image" src="https://github.com/user-attachments/assets/9a71fdeb-54cb-4f04-9315-e4b5537bc641" />

### 6.3. Chạy ứng dụng trên localhost

<img width="314" height="179" alt="image" src="https://github.com/user-attachments/assets/12370d5e-b480-40d0-b096-27f5a3a96428" />

<img width="351" height="207" alt="image" src="https://github.com/user-attachments/assets/43380fb0-96f7-45db-9e85-2c6539a74c37" />

### 6.4. Kiểm thử API bằng Postman

<img width="881" height="605" alt="image" src="https://github.com/user-attachments/assets/eae561e9-34f5-4be2-9107-62d2d15e5f24" />

<img width="909" height="615" alt="image" src="https://github.com/user-attachments/assets/67241543-ffd6-4850-b413-433d36b3865b" />

<img width="902" height="623" alt="image" src="https://github.com/user-attachments/assets/97ae5424-848b-4275-b4ce-ed33c927cd44" />

<img width="910" height="630" alt="image" src="https://github.com/user-attachments/assets/ecf1e767-d46a-4302-8f39-5e9e7ebff444" />

<img width="914" height="654" alt="image" src="https://github.com/user-attachments/assets/5c8e1356-3bec-4c4e-b4e0-f5601ebc4b8b" />

<img width="909" height="589" alt="image" src="https://github.com/user-attachments/assets/7056ab86-fa2b-463e-b4e7-72913c2605d5" />

<img width="895" height="620" alt="image" src="https://github.com/user-attachments/assets/2d4abcd0-c4b3-4163-bb5f-b6c94373df77" />

### 6.5. Kiểm tra dữ liệu MongoDB

<img width="920" height="247" alt="image" src="https://github.com/user-attachments/assets/db5fce60-cebf-49ef-9b44-a0fb368eac7d" />

## 7. Triển khai ứng dụng trên Render

- Đưa mã nguồn dự án lên GitHub.
- Tạo Web Service trên Render và kết nối repository.
- Cấu hình lệnh Build: `npm install`.
- Cấu hình lệnh Start: `npm start`.
- Thiết lập biến môi trường `MONGO_URI` bằng chuỗi kết nối MongoDB Atlas.
- Triển khai và kiểm tra các API sau khi hoàn tất.

**Link ứng dụng Render: https://nodejs-10-arex.onrender.com

 ## Hình ảnh minh họa : 
 
 <img width="546" height="193" alt="image" src="https://github.com/user-attachments/assets/b5ff8a5e-7aa5-4d9b-b87c-7394c814c774" />

 

## 8. Kết quả đạt được

- Xây dựng thành công API quản lý công việc bằng Node.js và Express.
- Kết nối và lưu trữ dữ liệu trên MongoDB.
- Thực hiện đầy đủ chức năng CRUD và lọc dữ liệu.
- Kiểm thử API bằng Postman.
- Triển khai ứng dụng trên Render.

## 9. Thông tin bài nộp

- Môn học: NodeJS
- Bài thực hành: Bài 05
- Tên dự án: QuanlyCV

