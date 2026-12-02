# BÀI 02 – WEBSITE TRA CỨU SẢN PHẨM

## 1. Thông tin sinh viên

- Họ và tên: Võ Thành Phúc
- Mã sinh viên: CDCNTT18A22
- Lớp: CDCNTT18A
- Môn học: NodeJS
- Bài 4: Express Framework
- Tên website: TECH STORE

## 2. Chức năng ứng dụng

- Tạo mảng dữ liệu gồm 12 sản phẩm.
- Hiển thị danh sách tại `/products`.
- Xem chi tiết tại `/products/:id`.
- Tìm kiếm theo tên tại `/search?name=...`.
- Lọc theo giá tại `/filter?maxPrice=...`.
- Xử lý trường hợp không tìm thấy sản phẩm.
- Hiển thị hình ảnh sản phẩm và giao diện responsive.

# PHẦN 1. CHẠY ỨNG DỤNG TRÊN LOCALHOST

## 1. Các lệnh thực hiện

Lệnh chạy chương trình :

<img width="735" height="75" alt="image" src="https://github.com/user-attachments/assets/0493c95c-717b-4c85-9a28-0428d936aef2" />

Đường dẫn truy cập:

<img width="299" height="33" alt="image" src="https://github.com/user-attachments/assets/442f2d5c-f7f0-4882-adef-b7b6f4bade35" />

## 2. Hình ảnh các bước thực hiện

### Cấu trúc thư mục

<img width="235" height="210" alt="image" src="https://github.com/user-attachments/assets/e78a21c3-c0c9-4d70-93df-d668e4eed668" />

###  giao diện trang chủ

<img width="1391" height="753" alt="image" src="https://github.com/user-attachments/assets/24edfef4-313c-4b87-b70a-0f170fffbacc" />

### Tất cả sản phẩm

<img width="1484" height="739" alt="image" src="https://github.com/user-attachments/assets/1b48c9b8-0aae-409e-b43a-dcd6c9854f7c" />

<img width="1411" height="553" alt="image" src="https://github.com/user-attachments/assets/3899b747-7abf-4443-9ea2-5894d1af2901" />

<img width="1378" height="568" alt="image" src="https://github.com/user-attachments/assets/5f47693d-b87f-40db-806a-d4187405d8f2" />

###  xem chi tiết

<img width="1394" height="667" alt="image" src="https://github.com/user-attachments/assets/010b0127-a9b5-416a-b162-1a8cd330887a" />

### tìm kiếm sản phẩm

<img width="699" height="176" alt="image" src="https://github.com/user-attachments/assets/83298b80-52a7-42a7-8b70-86b84b95c92d" />

###  lọc giá sản phẩm

<img width="673" height="174" alt="image" src="https://github.com/user-attachments/assets/33fb131b-2516-4af8-860f-149d17f70e66" />

### Không tìm thấy sản phẩm

<img width="1489" height="589" alt="image" src="https://github.com/user-attachments/assets/7796f4ae-a174-4e1b-a07f-0c5da2824ae5" />

# PHẦN 2. TRIỂN KHAI TRÊN FREE HOST

## 1. Các bước triển khai

- Đưa mã nguồn lên GitHub tại NodeJS/Bai04/Bt02.
- Đăng nhập Render bằng tài khoản GitHub.
- Tạo Web Service và chọn repository NodeJS.
- Cấu hình dịch vụ và chọn gói Free.
- Deploy và kiểm tra website trực tuyến.

## 2. Thông số cấu hình Render

| Thông số | Giá trị |
|---|---|
| Runtime | Node |
| Branch | master |
| Root Directory | Bai04/Bt02 |
| Build Command | npm install |
| Start Command | npm start |
| Instance Type | Free |

## 3. Hình ảnh triển khai

### Đăng nhập Render

![DangNhapRender](images/16_DangNhapRender.png)

### Kết nối GitHub

![KetNoiGithub](images/17_KetNoiGithub.png)

### Cấu hình Render

![CauHinhRender](images/18_CauHinhRender.png)

### Triển khai thành công

![DeployThanhCong](images/19_DeployThanhCong.png)

### Giao diện website trên Free Host

![GiaoDienFreeHost](images/20_GiaoDienFreeHost.png)

## 4. Link ứng dụng

- Localhost: [http://localhost:3000/products](http://localhost:3000/products)
- Free Host: Dán link Render tại đây.

## 5. Kết luận

Website TECH STORE đáp ứng đầy đủ 6 yêu cầu
của bài thực hành NodeJS và Express Framework.
