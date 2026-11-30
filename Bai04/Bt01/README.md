# Bài 1: Xây dựng website giới thiệu bản thân bằng Express

## 1. Thực hiện và kiểm tra trên localhost

### Công nghệ sử dụng
- Node.js
- Express.js
- HTML, CSS
- Visual Studio Code

### Các lệnh thực hiện

  <img width="565" height="595" alt="image" src="https://github.com/user-attachments/assets/82bc5b84-f531-4833-bc0d-33ce4198fa35" />


### Chức năng đã xây dựng
- `/`: Trang chủ.
- `/about`: Giới thiệu bản thân.
- `/skills`: Kỹ năng.
- `/hobbies`: Sở thích.
- `/contact`: Liên hệ.
- Xử lý đường dẫn không tồn tại bằng HTTP 404.
- Thiết kế giao diện HTML/CSS có menu điều hướng.

### Hình ảnh kết quả

- `localhost-home.png`: Trang chủ.

  <img width="496" height="368" alt="image" src="https://github.com/user-attachments/assets/ff4fc225-1260-4fb4-96c1-44f000f5b043" />

- `localhost-about.png`: Trang giới thiệu.

 <img width="436" height="383" alt="image" src="https://github.com/user-attachments/assets/8c4b7d1d-967b-4b99-aff0-ef0ddda272ce" />

- `localhost-skills.png`: Trang kỹ năng.

 <img width="352" height="594" alt="image" src="https://github.com/user-attachments/assets/3ecb8d8e-69d3-45e9-aa5a-f341c8f9a46b" />

- `localhost-hobbies.png`: Trang sở thích.

  <img width="372" height="467" alt="image" src="https://github.com/user-attachments/assets/99fc3e0b-b1b0-4180-bf40-e5deeb31d661" />

- `localhost-contact.png`: Trang liên hệ.

  <img width="416" height="370" alt="image" src="https://github.com/user-attachments/assets/f89c6c53-3a17-4556-8663-f937c6d87ec6" />

- `localhost-404.png`: Trang lỗi 404.

  <img width="445" height="365" alt="image" src="https://github.com/user-attachments/assets/62f51c64-52e0-4720-a6d4-6f7aa65057aa" />


## 2. Khảo sát và triển khai Hosting

### Khảo sát dịch vụ Hosting miễn phí

| Dịch vụ | Đặc điểm |
|---|---|
| Render | Hỗ trợ triển khai Node.js, Express từ GitHub |
| Koyeb | Hỗ trợ ứng dụng Node.js và Web Service |
| Railway | Hỗ trợ triển khai Node.js, có hạn mức sử dụng miễn phí |

### Dịch vụ lựa chọn: Render

Các bước triển khai:
1. Đưa mã nguồn lên GitHub.
2. Truy cập https://render.com và đăng ký tài khoản.
3. Kết nối tài khoản GitHub.
4. Chọn New → Web Service.
5. Chọn repository chứa dự án Bt01.
6. Cấu hình:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance Type: Free
7. Nhấn Deploy và chờ triển khai hoàn tất.
8. Truy cập đường link Render để kiểm tra website.

### Kết quả triển khai

**Link ứng dụng:[** [Dán đường link Render sau khi triển khai thành công]](https://nodejs-y5no.onrender.com/)

**Hình ảnh:

<img width="1520" height="787" alt="image" src="https://github.com/user-attachments/assets/40901dd4-dd29-4a31-baf6-36240e27bb4f" />



