# BÀI 02 – XÂY DỰNG WEB SERVER BẰNG HTTP

## 1. Thông tin sinh viên

- Họ và tên: Võ Thành Phúc
- Mã sinh viên: CDCNTT18A22
- Môn học: Lập trình Node.js

## 2. Yêu cầu bài tập

- Sử dụng module http tạo Web Server tại cổng 3000.
- Route `/`: Hiển thị lời chào và mã sinh viên.
- Route `/about`: Hiển thị thông tin giới thiệu bản thân.
- Xử lý đường dẫn không tồn tại với HTTP 404.

## 3. Cấu trúc thư mục

<img width="204" height="105" alt="image" src="https://github.com/user-attachments/assets/999b8797-7728-47e0-83e3-2813c97b29a1" />


## 4. Lệnh chạy chương trình

<img width="759" height="201" alt="image" src="https://github.com/user-attachments/assets/cbab0e1c-d056-43e4-9878-c5c351fe480e" />


## 5. Đường dẫn kiểm tra

| Đường dẫn | Chức năng | HTTP |
|---|---|---|
| http://localhost:3000 | Trang chủ | 200 |
| http://localhost:3000/about | Giới thiệu bản thân | 200 |
| http://localhost:3000/abc | Trang không tồn tại | 404 |

## 6. Hình ảnh minh chứng

### 6.1. Cấu trúc thư mục

<img width="194" height="107" alt="image" src="https://github.com/user-attachments/assets/1f956c0a-feb3-46f4-a8e4-b8676c62897b" />

### 6.2. Giao diện trang chủ

<img width="1578" height="825" alt="image" src="https://github.com/user-attachments/assets/92f89eb2-271a-4d4b-9137-c43015bf4fa8" />


### 6.3. Giao diện giới thiệu bản thân

<img width="1585" height="816" alt="image" src="https://github.com/user-attachments/assets/96dfd4f4-e80f-436f-a194-c74c72e1421a" />


### 6.4. Xử lý lỗi HTTP 404

<img width="1587" height="808" alt="image" src="https://github.com/user-attachments/assets/285bc39b-4cb4-4ac8-b648-2b809b7eccb9" />


### 6.5. Kết quả HTTP trên Terminal

<img width="346" height="103" alt="image" src="https://github.com/user-attachments/assets/97df9b47-ccb5-46df-a3f7-95b25f479662" />


## 7. Kết quả

- Web Server được cấu hình tại cổng 3000.
- Hiển thị lời chào và mã sinh viên.
- Hiển thị thông tin giới thiệu bản thân.
- Xử lý đường dẫn không tồn tại bằng HTTP 404.
- Giao diện HTML/CSS có màu sắc và menu điều hướng.

## 8. Kết luận

Bài thực hành giúp hiểu cách sử dụng module http
trong Node.js, xây dựng Web Server, xử lý đường dẫn
và trả về mã trạng thái HTTP.
