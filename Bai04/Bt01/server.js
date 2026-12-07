const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Đường dẫn tuyệt đối đến file CSS
const cssPath = path.join(__dirname, 'styles.css');

// Cung cấp CSS cho trình duyệt
app.get('/styles.css', (req, res) => {
    res.sendFile(cssPath);
});

// Giao diện chung cho toàn bộ website
function layout(title, content, activePage = '') {
    const css = fs.readFileSync(cssPath, 'utf8');

    const menu = [
        { url: '/', name: 'Trang chủ' },
        { url: '/about', name: 'Giới thiệu' },
        { url: '/skills', name: 'Kỹ năng' },
        { url: '/hobbies', name: 'Sở thích' },
        { url: '/contact', name: 'Liên hệ' }
    ];

    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">

        <meta name="viewport"
              content="width=device-width, initial-scale=1.0">

        <title>${title} - My Profile</title>

        <style>
            ${css}
        </style>
    </head>

    <body>

        <header>
            <div class="header-container">

                <a class="logo" href="/">
                    ◈ MY PROFILE
                </a>

                <nav>
                    ${menu.map(item => `
                        <a href="${item.url}"
                           class="${activePage === item.url
                               ? 'active' : ''}">

                            ${item.name}

                        </a>
                    `).join('')}
                </nav>

            </div>
        </header>

        <main class="container">

            ${content}

        </main>

        <footer>
            <h3>MY PROFILE</h3>

            <p>
                Website giới thiệu bản thân
            </p>

            <p>
                © 2026 Võ Thành Phúc - My Profile
            </p>
        </footer>

    </body>
    </html>
    `;
}

// =====================================
// ROUTE 1: TRANG CHỦ
// =====================================

app.get('/', (req, res) => {

    res.send(layout('Trang chủ', `

        <section class="hero">

            <div class="hero-content">

                <span class="badge">
                    PERSONAL WEBSITE
                </span>

                <h1>
                    Xin chào! Tôi là
                    <span>Võ Thành Phúc</span>
                </h1>

                <p>
                    Chào mừng bạn đến với website
                    giới thiệu bản thân của tôi.
                    Đây là nơi chia sẻ thông tin,
                    kỹ năng và sở thích cá nhân.
                </p>

                <a href="/about" class="button">
                    Tìm hiểu về tôi →
                </a>

            </div>

            <div class="avatar-area">

                <div class="avatar">
                    TP
                </div>

                <p>Võ Thành Phúc</p>

                <span>Sinh viên Công nghệ thông tin</span>

            </div>

        </section>

        <section class="section-title">

            <h2>Khám phá về tôi</h2>

            <p>
                Tìm hiểu thêm về thông tin cá nhân
                và hành trình học tập của tôi.
            </p>

        </section>

        <section class="grid">

            <article class="card">

                <div class="card-icon blue">👤</div>

                <h3>Giới thiệu</h3>

                <p>
                    Thông tin cá nhân, học tập
                    và định hướng tương lai.
                </p>

                <a href="/about" class="card-link">
                    Xem thêm →
                </a>

            </article>

            <article class="card">

                <div class="card-icon purple">💻</div>

                <h3>Kỹ năng</h3>

                <p>
                    Những kiến thức và kỹ năng
                    trong lĩnh vực lập trình.
                </p>

                <a href="/skills" class="card-link">
                    Xem thêm →
                </a>

            </article>

            <article class="card">

                <div class="card-icon orange">🎯</div>

                <h3>Sở thích</h3>

                <p>
                    Những hoạt động yêu thích
                    trong học tập và cuộc sống.
                </p>

                <a href="/hobbies" class="card-link">
                    Xem thêm →
                </a>

            </article>

        </section>

    `, '/'));

});

// =====================================
// ROUTE 2: GIỚI THIỆU
// =====================================

app.get('/about', (req, res) => {

    res.send(layout('Giới thiệu', `

        <section class="page-banner">

            <span>ABOUT ME</span>

            <h1>Giới thiệu bản thân</h1>

            <p>
                Tìm hiểu thêm về tôi
                và hành trình học tập.
            </p>

        </section>

        <section class="about-layout">

            <article class="card profile-card">

                <div class="avatar small-avatar">
                    TP
                </div>

                <h2>Võ Thành Phúc</h2>

                <p>Sinh viên Công nghệ thông tin</p>

                <span class="status">
                    ● Đang học tập
                </span>

            </article>

            <article class="card">

                <h2>Thông tin cá nhân</h2>

                <div class="info-row">
                    <span>Họ và tên</span>
                    <strong>Võ Thành Phúc</strong>
                </div>

                <div class="info-row">
                    <span>Ngành học</span>
                    <strong>Công nghệ thông tin</strong>
                </div>

                <div class="info-row">
                    <span>Vai trò</span>
                    <strong>Sinh viên</strong>
                </div>

                <div class="info-row">
                    <span>Lĩnh vực quan tâm</span>
                    <strong>Lập trình website</strong>
                </div>

                <h3 class="subheading">
                    Mục tiêu học tập
                </h3>

                <p>
                    Tôi mong muốn nâng cao kiến thức
                    về công nghệ thông tin, rèn luyện
                    kỹ năng lập trình và xây dựng
                    những ứng dụng hữu ích trong thực tế.
                </p>

                <a href="/skills" class="button">
                    Khám phá kỹ năng →
                </a>

            </article>

        </section>

    `, '/about'));

});

// =====================================
// ROUTE 3: KỸ NĂNG
// =====================================

app.get('/skills', (req, res) => {

    const skills = [
        {
            icon: '🌐',
            name: 'HTML',
            desc: 'Xây dựng cấu trúc trang web.',
            color: 'orange'
        },
        {
            icon: '🎨',
            name: 'CSS',
            desc: 'Thiết kế giao diện website.',
            color: 'blue'
        },
        {
            icon: '⚡',
            name: 'JavaScript',
            desc: 'Xử lý logic và tương tác.',
            color: 'orange'
        },
        {
            icon: '🟢',
            name: 'Node.js',
            desc: 'Xây dựng máy chủ website.',
            color: 'green'
        },
        {
            icon: '🚀',
            name: 'Express',
            desc: 'Xây dựng Route và Web Server.',
            color: 'purple'
        },
        {
            icon: '📁',
            name: 'GitHub',
            desc: 'Quản lý và chia sẻ mã nguồn.',
            color: 'blue'
        }
    ];

    res.send(layout('Kỹ năng', `

        <section class="page-banner">

            <span>MY SKILLS</span>

            <h1>Kỹ năng của tôi</h1>

            <p>
                Những công nghệ đang học tập
                và thực hành.
            </p>

        </section>

        <section class="grid">

            ${skills.map(skill => `

                <article class="card">

                    <div class="card-icon ${skill.color}">
                        ${skill.icon}
                    </div>

                    <h3>${skill.name}</h3>

                    <p>${skill.desc}</p>

                    <span class="skill-label">
                        Đang học tập
                    </span>

                </article>

            `).join('')}

        </section>

    `, '/skills'));

});

// =====================================
// ROUTE 4: SỞ THÍCH
// =====================================

app.get('/hobbies', (req, res) => {

    const hobbies = [
        {
            icon: '💻',
            name: 'Lập trình',
            desc: 'Tìm hiểu công nghệ và xây dựng ứng dụng.'
        },
        {
            icon: '🎵',
            name: 'Nghe nhạc',
            desc: 'Thư giãn sau những giờ học tập.'
        },
        {
            icon: '📚',
            name: 'Đọc sách',
            desc: 'Khám phá kiến thức và học hỏi điều mới.'
        },
        {
            icon: '🎮',
            name: 'Chơi game',
            desc: 'Giải trí trong thời gian rảnh.'
        },
        {
            icon: '🌄',
            name: 'Du lịch',
            desc: 'Khám phá những địa điểm mới.'
        },
        {
            icon: '📷',
            name: 'Chụp ảnh',
            desc: 'Lưu giữ những khoảnh khắc đáng nhớ.'
        }
    ];

    res.send(layout('Sở thích', `

        <section class="page-banner">

            <span>MY HOBBIES</span>

            <h1>Sở thích của tôi</h1>

            <p>
                Những hoạt động mang lại
                niềm vui trong cuộc sống.
            </p>

        </section>

        <section class="grid">

            ${hobbies.map(hobby => `

                <article class="card hobby-card">

                    <div class="hobby-icon">
                        ${hobby.icon}
                    </div>

                    <h3>${hobby.name}</h3>

                    <p>${hobby.desc}</p>

                </article>

            `).join('')}

        </section>

    `, '/hobbies'));

});

// =====================================
// ROUTE 5: LIÊN HỆ
// =====================================

app.get('/contact', (req, res) => {

    res.send(layout('Liên hệ', `

        <section class="page-banner">

            <span>CONTACT ME</span>

            <h1>Liên hệ với tôi</h1>

            <p>
                Kết nối và trao đổi
                về học tập, công nghệ.
            </p>

        </section>

        <section class="grid">

            <article class="card">

                <div class="card-icon blue">👤</div>

                <h3>Họ và tên</h3>

                <p>Võ Thành Phúc</p>

            </article>

            <article class="card">

                <div class="card-icon purple">📧</div>

                <h3>Email</h3>

                <p>vothanhphuc2809@gmail.com</p>

            </article>

            <article class="card">

                <div class="card-icon green">💻</div>

                <h3>GitHub</h3>

                <p>Xem các dự án lập trình.</p>

                <a class="card-link"
                   href="https://github.com/vothanhphuc2809-dot"
                   target="_blank"
                   rel="noopener noreferrer">

                    Mở GitHub →

                </a>

            </article>

        </section>

        <section class="card contact-box">

            <h2>Cảm ơn bạn đã ghé thăm!</h2>

            <p>
                Website được xây dựng bằng
                Node.js, Express, HTML và CSS.
            </p>

            <a href="/" class="button">
                Quay về trang chủ
            </a>

        </section>

    `, '/contact'));

});

// =====================================
// XỬ LÝ LỖI HTTP 404
// =====================================

app.use((req, res) => {

    res.status(404).send(layout('Lỗi 404', `

        <section class="error-page">

            <div class="error-code">404</div>

            <h1>Không tìm thấy trang!</h1>

            <p>
                Đường dẫn bạn truy cập không tồn tại.
                Vui lòng kiểm tra và thử lại.
            </p>

            <a href="/" class="button">
                ← Quay về trang chủ
            </a>

        </section>

    `));

});

// =====================================
// KHỞI ĐỘNG SERVER
// =====================================

app.listen(PORT, '0.0.0.0', () => {

    console.log('================================');

    console.log('MY PROFILE - VO THANH PHUC');

    console.log('Khoi dong Server thanh cong!');

    console.log('Port: ' + PORT);

    console.log('http://localhost:' + PORT);

    console.log('================================');

});