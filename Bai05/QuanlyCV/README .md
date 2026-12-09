# QUẢN LÝ CÔNG VIỆC – QUANLYCV

## 1. Giới thiệu

Xây dựng hệ thống API quản lý các công việc hằng ngày bằng Node.js, Express.js và MongoDB.

Mỗi công việc bao gồm:
- Tiêu đề.
- Mô tả.
- Thời hạn.
- Mức độ ưu tiên.
- Trạng thái công việc.

## 2. Công nghệ sử dụng

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman
- GitHub
- Render

## 3. Cấu trúc thư mục

<img width="352" height="452" alt="image" src="https://github.com/user-attachments/assets/f31ccafe-31ec-4b67-89f0-85d5e6e07983" />

## 4. Các lệnh thực hiện

### Bước 1: Khởi tạo dự án

<img width="728" height="499" alt="image" src="https://github.com/user-attachments/assets/3e4f78e2-9b4e-4481-8baa-26f74608b69f" />

### Bước 2: Cài đặt Express và MongoDB

<img width="800" height="309" alt="image" src="https://github.com/user-attachments/assets/67e3b3a5-e7a1-4d18-aa0c-1e82050d880c" />

### Bước 3: Cài đặt Nodemon

<img width="797" height="291" alt="image" src="https://github.com/user-attachments/assets/54f31181-dd8e-48cb-979a-88f275122404" />

### Bước 4: Khởi chạy ứng dụng

<img width="711" height="174" alt="image" src="https://github.com/user-attachments/assets/f531a0fa-d0de-437d-b6dd-cff3c217d24f" />

### Bước 5: Địa chỉ chạy ứng dụng

http://localhost:3000

## 5. Hình ảnh minh chứng trên localhost

### 5.1. Cấu trúc thư mục dự án

<img width="355" height="420" alt="image" src="https://github.com/user-attachments/assets/29695cbc-8f66-409b-84d2-7c3cc7ea5b2e" />

### 5.2. Hình ảnh Chạy ứng dụng trên localhost

<img width="294" height="168" alt="image" src="https://github.com/user-attachments/assets/a2380c3d-c48a-497f-b31e-abb36d2713b2" />


<img width="443" height="698" alt="image" src="https://github.com/user-attachments/assets/376a0019-12c2-4314-811b-034aea89f5a3" />


### 5.4. Kiểm thử GET lấy danh sách công việc

<img width="900" height="619" alt="image" src="https://github.com/user-attachments/assets/2d7f4005-1312-47a2-9b0e-72356e0804a4" />


### 5.5 Kiểm thử GET Xem chi tiết công việc

<img width="884" height="610" alt="image" src="https://github.com/user-attachments/assets/ce9c1b92-3815-4d90-b7b9-c77b2d58a23b" />

### 5.6. Kiểm thử POST thêm công việc

<img width="969" height="635" alt="image" src="https://github.com/user-attachments/assets/4027e238-a386-49e0-924f-fa32285b7e95" />

### 5.7. Kiểm thử PUT cập nhật công việc

<img width="903" height="623" alt="image" src="https://github.com/user-attachments/assets/7f5f20af-762e-4908-8b63-8b0f58c3a533" />

### 5.8. Kiểm thử DELETE xóa công việc

<img width="916" height="622" alt="image" src="https://github.com/user-attachments/assets/bf128ff2-6e7a-49f3-8b40-e7551a0c205d" />

### 5.9. Kiểm thử GET lọc công việc đã hoàn thành

<img width="911" height="621" alt="image" src="https://github.com/user-attachments/assets/bc248106-97f6-4445-8021-7eb4565de746" />

### 5.10. Kiểm thử GET lọc công việc ưu tiên cao

<img width="907" height="611" alt="image" src="https://github.com/user-attachments/assets/39d62dbe-71c3-4ea5-a05f-8716661c56f4" />

### 5.10. Kiểm thử dữ liệu không hợp lệ

<img width="897" height="517" alt="image" src="https://github.com/user-attachments/assets/2907fb7d-8cd3-420a-b519-cb3e7ad56d82" />

### 5.11. Kiểm tra dữ liệu MongoDB

<img width="1202" height="424" alt="image" src="https://github.com/user-attachments/assets/4a898040-bc7e-420e-b172-5cc5a591f57c" />

<img width="1205" height="407" alt="image" src="https://github.com/user-attachments/assets/0c4c09f1-f9f0-4ef3-8a40-9ced273f22a8" />

## 6. Danh sách API

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/tasks | Lấy danh sách công việc |
| GET | /api/tasks/:id | Xem chi tiết |
| POST | /api/tasks | Thêm công việc |
| PUT | /api/tasks/:id | Cập nhật công việc |
| DELETE | /api/tasks/:id | Xóa công việc |
| GET | /api/tasks?status=completed | Lọc theo trạng thái |
| GET | /api/tasks?priority=high | Lọc ưu tiên cao |

## 7. Các mã trạng thái HTTP

- 200: Thành công.
- 201: Tạo dữ liệu thành công.
- 400: Dữ liệu không hợp lệ.
- 404: Không tìm thấy dữ liệu.
- 500: Lỗi máy chủ.

## 8. Triển khai ứng dụng trên Render

Ứng dụng sử dụng MongoDB Atlas để lưu trữ dữ liệu trực tuyến và Render để triển khai API.

Các bước triển khai:

1. Đưa mã nguồn lên GitHub.
2. Tạo cơ sở dữ liệu MongoDB Atlas.
3. Lấy chuỗi kết nối MongoDB.
4. Tạo Web Service trên Render.
5. Cấu hình biến môi trường MONGO_URI.
6. Cấu hình lệnh cài đặt và khởi chạy.
7. Deploy ứng dụng và kiểm tra API.

### Link ứng dụng đã triển khai

**Render URL:** DÁN_LINK_RENDER_THẬT_VÀO_ĐÂY

**GitHub:** DÁN_LINK_GITHUB_THẬT_VÀO_ĐÂY

### Ảnh minh chứng triển khai

![Ứng dụng triển khai thành công trên Render](images/11-render.png)

## 9. Kết luận

Đã hoàn thành hệ thống API quản lý công việc bằng Node.js, Express.js và MongoDB.

Các chức năng thêm, xem, cập nhật, xóa và lọc công việc đã được xây dựng. Các API được kiểm thử bằng Postman, bao gồm trường hợp dữ liệu hợp lệ và không hợp lệ.

Ứng dụng đã được triển khai trên Render và lưu trữ mã nguồn trên GitHub.
