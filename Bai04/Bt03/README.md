# BÀI TẬP 03 – XÂY DỰNG HỆ THỐNG GIÁM SÁT TRUY CẬP

## 1. Thông tin sinh viên

- Họ và tên: Võ Thành Phúc
- Mã sinh viên: CDCNTT18A22
- Lớp: CD-CNT18A
- Môn học: Lập trình NodeJS
- Bài 4: Xây dựng web với nền tảng Express
- Tên ứng dụng: NEWS PORTAL

## 2. Mục tiêu bài tập

Xây dựng website bằng Express Framework, sử dụng
Middleware để ghi nhật ký, thống kê số lượng yêu cầu
và kiểm soát quyền truy cập trang quản trị.

## 3. Nội dung thực hiện

- Xây dựng các trang /, /news, /admin, /stats.
- Tạo Middleware ghi thời gian truy cập.
- Ghi phương thức HTTP và đường dẫn truy cập.
- Tạo Middleware đếm số lượng yêu cầu.
- Kiểm soát trang quản trị bằng mã truy cập giả lập.
- Xử lý trạng thái HTTP 200, 403 và 404.
- Triển khai ứng dụng trên hosting Render.
- Quan sát Server Logs trên hosting.

## 4. Công nghệ sử dụng

- NodeJS
- Express Framework
- HTML
- CSS
- JavaScript
- GitHub
- Render

## 5. Cấu trúc thư mục

<img width="224" height="206" alt="image" src="https://github.com/user-attachments/assets/f263de5f-83b3-4006-b0e7-329a0a16351d" />


## 6. Hướng dẫn chạy chương trình

### Khởi động Web Server

<img width="700" height="74" alt="image" src="https://github.com/user-attachments/assets/84bbee31-16a9-4b03-981c-51e1697b22e3" />

### Đường dẫn truy cập

http://localhost:3000

Mã truy cập quản trị giả lập: 123456

## 7. Các đường dẫn kiểm thử

| Đường dẫn | Chức năng | HTTP mong đợi |
|---|---|---|
| / | Trang chủ | 200 |
| /news | Trang tin tức | 200 |
| /admin | Từ chối truy cập | 403 |
| /admin?code=111111 | Sai mã truy cập | 403 |
| /admin?code=123456 | Quản trị thành công | 200 |
| /stats | Thống kê truy cập | 200 |
| /not-found | Trang không tồn tại | 404 |

## 8. Hình ảnh thực hiện trên Localhost

### 8.1. Cấu trúc thư mục

<img width="235" height="240" alt="image" src="https://github.com/user-attachments/assets/daa847a4-1eb8-4461-9ca6-b12f87c45f87" />

### 8.2. Middleware ghi nhật ký

![MiddlewareLogger](images/02_CodeMiddlewareLogger.png)

### 8.7. Giao diện trang chủ

<img width="1406" height="741" alt="image" src="https://github.com/user-attachments/assets/a8d126cc-c64e-4ba6-9260-0230b7439481" />

<img width="1385" height="680" alt="image" src="https://github.com/user-attachments/assets/5fb4911e-1075-4c70-b5a0-5b230c6cd8a4" />

### 8.8. Giao diện trang tin tức

<img width="1344" height="731" alt="image" src="https://github.com/user-attachments/assets/7316cc95-bca5-4b1b-99b7-2b152ebb544f" />

### 8.9. Nhập mã truy cập quản trị

<img width="696" height="221" alt="image" src="https://github.com/user-attachments/assets/e767a72b-1112-4896-a0af-2aa07dc0a606" />

### 8.10. Truy cập quản trị thành công

<img width="1402" height="639" alt="image" src="https://github.com/user-attachments/assets/dc4af718-3a0e-4040-9a05-a9ebedd6f01f" />

### 8.11. Truy cập bị từ chối – HTTP 403

<img width="1426" height="789" alt="image" src="https://github.com/user-attachments/assets/c1bf12a6-b5d2-480f-b32b-a308cfe55260" />

### 8.12. Trang thống kê truy cập

<img width="1379" height="635" alt="image" src="https://github.com/user-attachments/assets/9b8dda50-a89b-476b-8601-2d62db7a839a" />

### 8.13. Trang không tồn tại – HTTP 404

<img width="1380" height="538" alt="image" src="https://github.com/user-attachments/assets/9f646670-b9e2-4303-81db-9697a10ca317" />

## 9. Triển khai ứng dụng trên Hosting Render

### 9.1. Cấu hình triển khai

| Nội dung | Giá trị |
|---|---|
| Service Name | NodeJS-2 |
| Language | Node |
| Branch | main |
| Root Directory | Bai04/Bt03 |
| Build Command | npm install |
| Start Command | node app.js |
| Instance Type | Free |

### 9.2. Link website Hosting trên render

<img width="1600" height="816" alt="image" src="https://github.com/user-attachments/assets/096feefd-9e4e-47cd-8e7a-d330fa473de8" />

Nhật ký máy chủ cần thể hiện:

- Thời gian truy cập.
- Phương thức HTTP GET và POST.
- Đường dẫn truy cập.
- Trạng thái HTTP 200, 403 và 404.

## 10. Đánh giá kết quả

| Yêu cầu | Trạng thái |
|---|---|
| Xây dựng 4 trang web | Đã xây dựng |
| Middleware ghi nhật ký | Đã xây dựng |
| Middleware đếm yêu cầu | Đã xây dựng |
| Kiểm soát truy cập quản trị | Đã xây dựng |
| Xử lý HTTP 200, 403, 404 | Đã xây dựng |
| Quan sát Server Logs trên Hosting | Chưa kiểm chứng |

## 11. Kết luận

Bài thực hành giúp hiểu cách xây dựng Web Server
bằng Express Framework, sử dụng Middleware,
kiểm soát quyền truy cập, xử lý trạng thái HTTP
và theo dõi nhật ký hoạt động của máy chủ.
