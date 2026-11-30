
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Su dung CSS trong thu muc public
app.use(express.static(path.join(__dirname, 'public')));

// Ham tao giao dien chung
function renderPage(title, content) {
    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title} - My Profile</title>
        <link rel="stylesheet" href="/css/style.css">
    </head>
    <body>
        <nav>
            <h2>My Profile</h2>
            <div class="menu">
                <a href="/">Trang chủ</a>
                <a href="/about">Giới thiệu</a>
                <a href="/skills">Kỹ năng</a>
                <a href="/hobbies">Sở thích</a>
                <a href="/contact">Liên hệ</a>
            </div>
        </nav>

        <main class="container">
            ${content}
        </main>

        <footer>
            <p>© 2026 Võ Thành Phúc      - My Profile</p>
        </footer>
    </body>
    </html>
    `;
}

// Trang chu
app.get('/', (req, res) => {
    res.send(renderPage('Trang chủ', `
        <section class="hero">
            <h1>Xin chào! Tôi là Võ Thành Phúc</h1>
            <p>Chào mừng bạn đến với website giới thiệu bản thân của tôi.</p>
            <a class="button" href="/about">Tìm hiểu về tôi</a>
        </section>
    `));
});

// Trang gioi thieu
app.get('/about', (req, res) => {
    res.send(renderPage('Giới thiệu', `
        <section class="content-box">
            <h1>Giới thiệu bản thân</h1>
            <p>Xin chào! Tôi là Võ Thành Phúc.</p>
            <p>Tôi là sinh viên ngành Công nghệ thông tin.</p>
            <p>Tôi yêu thích lập trình và tìm hiểu những công nghệ mới.</p>
        </section>
    `));
});

// Trang ky nang
app.get('/skills', (req, res) => {
    res.send(renderPage('Kỹ năng', `
        <section class="content-box">
            <h1>Kỹ năng của tôi</h1>
            <div class="card">
                <h3>HTML và CSS</h3>
                <p>Xây dựng và thiết kế giao diện website.</p>
            </div>
            <div class="card">
                <h3>JavaScript</h3>
                <p>Xây dựng chức năng tương tác cho website.</p>
            </div>
            <div class="card">
                <h3>Node.js và Express</h3>
                <p>Xây dựng ứng dụng web phía máy chủ.</p>
            </div>
            <div class="card">
                <h3>React Native</h3>
                <p>Phát triển ứng dụng di động.</p>
            </div>
        </section>
    `));
});

// Trang so thich
app.get('/hobbies', (req, res) => {
    res.send(renderPage('Sở thích', `
        <section class="content-box">
            <h1>Sở thích của tôi</h1>
            <div class="card">
                <h3>Lập trình</h3>
                <p>Tìm hiểu và thực hành các ngôn ngữ lập trình.</p>
            </div>
            <div class="card">
                <h3>Nghe nhạc</h3>
                <p>Thư giãn và giải trí bằng âm nhạc.</p>
            </div>
            <div class="card">
                <h3>Công nghệ</h3>
                <p>Khám phá các sản phẩm và công nghệ mới.</p>
            </div>
        </section>
    `));
});

// Trang lien he
app.get('/contact', (req, res) => {
    res.send(renderPage('Liên hệ', `
        <section class="content-box">
            <h1>Thông tin liên hệ</h1>
            <p><strong>Họ tên:</strong> Võ Thành Phúc</p>
            <p><strong>Ngành học:</strong> Công nghệ thông tin</p>
            <p><strong>Email:</strong> vothanhphuc2809@gmail.com</p>
        </section>
    `));
});

// Xu ly duong dan khong ton tai
app.use((req, res) => {
    res.status(404).send(renderPage('404', `
        <section class="content-box">
            <h1>404 - Không tìm thấy trang!</h1>
            <p>Đường dẫn bạn truy cập không tồn tại.</p>
            <a class="button" href="/">Quay về trang chủ</a>
        </section>
    `));
});

// Khoi dong server
app.listen(PORT, () => {
    console.log(`Server dang chay tai http://localhost:${PORT}`);
});
