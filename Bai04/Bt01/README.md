# Bài 1: Xây dựng website giới thiệu bản thân bằng Express

## 1. Thực hiện và kiểm tra trên localhost

### Công nghệ sử dụng
- Node.js
- Express.js
- HTML, CSS
- Visual Studio Code

### lệnh chạy chương trình

 <img width="762" height="215" alt="image" src="https://github.com/user-attachments/assets/9c698f2c-b546-42ee-9177-387fba8b3a55" />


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

 <img width="1111" height="755" alt="image" src="https://github.com/user-attachments/assets/43007105-db44-44c9-a771-a62869846314" />

- `localhost-about.png`: Trang giới thiệu.

 <img width="1597" height="822" alt="image" src="https://github.com/user-attachments/assets/8ae80ce8-d5aa-4af0-a57b-0bfd87084b83" />

- `localhost-skills.png`: Trang kỹ năng.

<img width="1583" height="818" alt="image" src="https://github.com/user-attachments/assets/eaff4615-b97e-4d0d-adf0-1195aae54081" />


- `localhost-hobbies.png`: Trang sở thích.

 <img width="1586" height="813" alt="image" src="https://github.com/user-attachments/assets/8a99323c-95d4-4616-b48e-dab030fbdb53" />


- `localhost-contact.png`: Trang liên hệ.

 <img width="1583" height="824" alt="image" src="https://github.com/user-attachments/assets/7b67aa06-20fa-4ac5-9348-63c014ba3776" />


- `localhost-404.png`: Trang lỗi 404.

 <img width="1596" height="823" alt="image" src="https://github.com/user-attachments/assets/fe2ea137-302c-4127-9469-3f6947e11079" />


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

**Link ứng dụng: https://nodejs-9-k4zg.onrender.com/

**Hình ảnh:

<img width="1580" height="743" alt="image" src="https://github.com/user-attachments/assets/a5ae6724-f226-4f42-b277-980862dcbebe" />




