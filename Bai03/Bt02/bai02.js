const http = require('http');

const PORT = 3000;

// Thong tin sinh vien
const studentName = 'Võ Thành Phúc';
const studentId = 'CDCNTT18A22';
const studentClass = 'CD-CNTT18A';

// =========================================
// GIAO DIEN HTML VA CSS
// =========================================

function layout(title, content) {
    return `
    <!DOCTYPE html>
    <html lang="vi">

    <head>
        <meta charset="UTF-8">

        <meta name="viewport"
              content="width=device-width, initial-scale=1.0">

        <title>${title} | PHUC.SERVER</title>

        <style>

            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }

            body {
                font-family: Arial, Helvetica, sans-serif;
                background: #eff6ff;
                color: #1e293b;
                min-height: 100vh;
                display: flex;
                flex-direction: column;
                line-height: 1.7;
            }

            a {
                text-decoration: none;
            }

            header {
                background: linear-gradient(
                    120deg,
                    #172554,
                    #1d4ed8
                );

                color: white;
                padding: 22px 7%;

                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
                gap: 15px;
            }

            .logo {
                color: white;
                font-size: 26px;
                font-weight: bold;
                letter-spacing: 2px;
            }

            .logo span {
                color: #fdba74;
            }

            nav {
                display: flex;
                gap: 15px;
            }

            nav a {
                color: white;
                padding: 10px 18px;
                border-radius: 8px;
                font-weight: bold;
                transition: 0.3s;
            }

            nav a:hover {
                background: #ffffff25;
            }

            main {
                width: 100%;
                max-width: 1100px;
                margin: 45px auto;
                padding: 0 20px;
                flex: 1;
            }

            .hero {
                background: white;
                padding: 45px;
                border-radius: 22px;
                border: 1px solid #bfdbfe;
                box-shadow: 0 10px 35px #1d4ed815;
            }

            .status {
                display: inline-block;
                background: #dcfce7;
                color: #15803d;
                font-size: 12px;
                font-weight: bold;
                padding: 7px 16px;
                border-radius: 30px;
                margin-bottom: 22px;
            }

            h1 {
                color: #1d4ed8;
                font-size: 43px;
                margin-bottom: 15px;
            }

            h2 {
                font-size: 30px;
                margin-bottom: 15px;
            }

            p {
                color: #64748b;
                font-size: 17px;
                margin-bottom: 20px;
            }

            .student-code {
                background: #eff6ff;
                border-left: 5px solid #2563eb;
                padding: 20px;
                border-radius: 10px;
                margin: 25px 0;
            }

            .student-code span {
                display: block;
                color: #64748b;
                font-size: 13px;
                font-weight: bold;
                letter-spacing: 1px;
            }

            .student-code strong {
                color: #1d4ed8;
                font-size: 30px;
            }

            .button {
                display: inline-block;
                background: #ea580c;
                color: white;
                padding: 13px 24px;
                border-radius: 9px;
                font-weight: bold;
                transition: 0.3s;
            }

            .button:hover {
                background: #c2410c;
                transform: translateY(-3px);
                box-shadow: 0 8px 20px #ea580c30;
            }

            .statistics {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 20px;
                margin-top: 25px;
            }

            .stat-card {
                background: white;
                border: 1px solid #bfdbfe;
                border-radius: 15px;
                padding: 25px;
                text-align: center;
            }

            .stat-card h3 {
                color: #1d4ed8;
                font-size: 26px;
                margin-bottom: 8px;
            }

            .stat-card p {
                font-size: 14px;
                margin: 0;
            }

            .about {
                background: white;
                padding: 40px;
                border-radius: 20px;
                border: 1px solid #bfdbfe;
                box-shadow: 0 10px 30px #1d4ed810;
            }

            .avatar {
                width: 120px;
                height: 120px;
                margin: 0 auto 25px;

                background: linear-gradient(
                    135deg,
                    #2563eb,
                    #172554
                );

                color: white;
                border: 5px solid #bfdbfe;
                border-radius: 50%;

                display: flex;
                align-items: center;
                justify-content: center;

                font-size: 42px;
                font-weight: bold;
            }

            .about-title {
                text-align: center;
                margin-bottom: 30px;
            }

            .info-row {
                display: flex;
                justify-content: space-between;
                gap: 15px;

                padding: 18px 0;
                border-bottom: 1px solid #e2e8f0;
            }

            .info-row span {
                color: #64748b;
            }

            .info-row strong {
                color: #1e40af;
                text-align: right;
            }

            .description {
                background: #eff6ff;
                padding: 25px;
                border-radius: 12px;
                margin: 25px 0;
            }

            .description h3 {
                color: #1d4ed8;
                margin-bottom: 12px;
            }

            .description p {
                margin: 0;
            }

            .error-page {
                background: white;
                padding: 60px 25px;
                text-align: center;
                border-radius: 20px;
                border: 1px solid #fecaca;
            }

            .error-code {
                color: #dc2626;
                font-size: 130px;
                line-height: 1.2;
                font-weight: bold;
            }

            .error-page h1 {
                color: #b91c1c;
                font-size: 32px;
                margin: 20px 0;
            }

            .error-status {
                display: inline-block;
                background: #fee2e2;
                color: #b91c1c;
                padding: 7px 16px;
                border-radius: 20px;
                font-weight: bold;
                margin-bottom: 15px;
            }

            footer {
                background: #172554;
                color: white;
                text-align: center;
                padding: 25px;
            }

            footer p {
                color: #bfdbfe;
                font-size: 14px;
                margin: 5px 0;
            }

            @media (max-width: 650px) {

                header {
                    justify-content: center;
                }

                main {
                    margin: 25px auto;
                }

                .hero,
                .about {
                    padding: 25px;
                }

                h1 {
                    font-size: 32px;
                }

                h2 {
                    font-size: 23px;
                }

                .statistics {
                    grid-template-columns: 1fr;
                }

                .student-code strong {
                    font-size: 24px;
                }

                .error-code {
                    font-size: 85px;
                }

                .info-row {
                    font-size: 14px;
                }

            }

        </style>

    </head>

    <body>

        <header>

            <a class="logo" href="/">
                PHUC<span>.SERVER</span>
            </a>

            <nav>
                <a href="/">Trang chủ</a>
                <a href="/about">Giới thiệu</a>
            </nav>

        </header>

        <main>
            ${content}
        </main>

        <footer>

            <strong>PHUC.SERVER</strong>

            <p>
                Bài tập Node.js - HTTP Web Server
            </p>

            <p>
                © 2026 ${studentName}
            </p>

        </footer>

    </body>

    </html>
    `;
}

// =========================================
// TAO WEB SERVER BANG MODULE HTTP
// =========================================

const server = http.createServer((req, res) => {

    const pathname = req.url.split('?')[0];

    // =====================================
    // ROUTE / - TRANG CHU
    // =====================================

    if (pathname === '/') {

        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8'
        });

        res.end(layout('Trang chủ', `

            <section class="hero">

                <span class="status">
                    ● SERVER ONLINE
                </span>

                <h1>Xin chào! 👋</h1>

                <h2>Tôi là ${studentName}</h2>

                <p>
                    Chào mừng bạn đến với Web Server
                    được xây dựng bằng module HTTP
                    của Node.js.
                </p>

                <div class="student-code">

                    <span>MÃ SINH VIÊN</span>

                    <strong>${studentId}</strong>

                </div>

                <a href="/about" class="button">
                    Giới thiệu bản thân →
                </a>

            </section>

            <section class="statistics">

                <div class="stat-card">

                    <h3>3000</h3>

                    <p>Cổng máy chủ</p>

                </div>

                <div class="stat-card">

                    <h3>200 OK</h3>

                    <p>Trạng thái HTTP</p>

                </div>

                <div class="stat-card">

                    <h3>Node.js</h3>

                    <p>Công nghệ sử dụng</p>

                </div>

            </section>

        `));

    }

    // =====================================
    // ROUTE /about - GIOI THIEU
    // =====================================

    else if (pathname === '/about') {

        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8'
        });

        res.end(layout('Giới thiệu', `

            <section class="about">

                <div class="about-title">

                    <div class="avatar">
                        TP
                    </div>

                    <h1>Giới thiệu bản thân</h1>

                    <p>Sinh viên Công nghệ thông tin</p>

                </div>

                <div class="info-row">

                    <span>Họ và tên</span>

                    <strong>${studentName}</strong>

                </div>

                <div class="info-row">

                    <span>Mã sinh viên</span>

                    <strong>${studentId}</strong>

                </div>

                <div class="info-row">

                    <span>Lớp</span>

                    <strong>${studentClass}</strong>

                </div>

                <div class="info-row">

                    <span>Ngành học</span>

                    <strong>Công nghệ thông tin</strong>

                </div>

                <div class="info-row">

                    <span>Môn học</span>

                    <strong>Lập trình Node.js</strong>

                </div>

                <div class="description">

                    <h3>Đôi nét về bản thân</h3>

                    <p>
                        Tôi là Võ Thành Phúc,
                        sinh viên ngành Công nghệ thông tin.
                        Tôi yêu thích tìm hiểu công nghệ,
                        học lập trình và xây dựng
                        các ứng dụng website.
                    </p>

                </div>

                <a href="/" class="button">
                    ← Quay về trang chủ
                </a>

            </section>

        `));

    }

    // =====================================
    // XU LY DUONG DAN KHONG TON TAI
    // =====================================

    else {

        res.writeHead(404, {
            'Content-Type': 'text/html; charset=utf-8'
        });

        res.end(layout('Lỗi 404', `

            <section class="error-page">

                <div class="error-code">
                    404
                </div>

                <span class="error-status">
                    HTTP 404 - NOT FOUND
                </span>

                <h1>Không tìm thấy trang!</h1>

                <p>
                    Đường dẫn bạn truy cập
                    không tồn tại trên máy chủ.
                </p>

                <a href="/" class="button">
                    ← Quay về trang chủ
                </a>

            </section>

        `));

    }

    console.log(
        req.method + ' ' +
        req.url + ' - HTTP ' +
        res.statusCode
    );

});

// =========================================
// KHOI DONG SERVER TAI CONG 3000
// =========================================

server.listen(PORT, () => {

    console.log('======================================');

    console.log('PHUC.SERVER - NODE.JS HTTP SERVER');

    console.log('Sinh vien: ' + studentName);

    console.log('Ma sinh vien: ' + studentId);

    console.log('Khoi dong Web Server thanh cong!');

    console.log('Cong hoat dong: ' + PORT);

    console.log('http://localhost:3000');

    console.log('http://localhost:3000/about');

    console.log('======================================');

});