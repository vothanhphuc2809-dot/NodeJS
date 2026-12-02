const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_CODE = process.env.ADMIN_CODE || '123456';

let requestCount = 0;
let requestLogs = [];
let methodCounts = {};
let statusCounts = {};

// Middleware ghi nhật ký
app.use((req, res, next) => {
    const time = new Date().toLocaleString('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh'
    });

    const method = req.method;
    const url = req.path;

    console.log(`[${time}] ${method} ${url}`);

    res.on('finish', () => {
        const status = res.statusCode;

        statusCounts[status] =
            (statusCounts[status] || 0) + 1;

        requestLogs.unshift({
            time,
            method,
            url,
            status
        });

        if (requestLogs.length > 30) {
            requestLogs.pop();
        }

        console.log(
            `[HTTP ${status}] ${method} ${url}`
        );
    });

    next();
});

// Middleware đếm số lượng yêu cầu
app.use((req, res, next) => {
    requestCount++;

    methodCounts[req.method] =
        (methodCounts[req.method] || 0) + 1;

    next();
});

// Sử dụng thư mục public
app.use(express.static(
    path.join(__dirname, 'public')
));

// Đọc dữ liệu từ form
app.use(express.urlencoded({
    extended: false
}));

// Bảo vệ nội dung HTML
function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[char]));
}

// Middleware kiểm soát trang quản trị
function checkAdmin(req, res, next) {

    const code = req.body?.code || req.query.code;

    if (code !== ADMIN_CODE) {
        return res.status(403).send(
            layout('Truy cập bị từ chối', `
                <div class="error-box">

                    <div class="error-number">403</div>

                    <h1>TRUY CẬP BỊ TỪ CHỐI</h1>

                    <p>
                        Mã truy cập không hợp lệ hoặc
                        bạn chưa có quyền quản trị.
                    </p>

                    <a class="button" href="/">
                        Quay lại trang chủ
                    </a>

                </div>
            `)
        );
    }

    next();
}

// Giao diện chung
function layout(title, content) {
    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport"
              content="width=device-width, initial-scale=1.0">

        <title>${escapeHtml(title)} | NEWS PORTAL</title>

        <link rel="stylesheet" href="/style.css">
    </head>

    <body>

        <header>

            <a class="logo" href="/">
                NEWS<span>PORTAL</span>
            </a>

            <nav>
                <a href="/">Trang chủ</a>
                <a href="/news">Tin tức</a>
                <a href="/admin">Quản trị</a>
                <a href="/stats">Thống kê</a>
            </nav>

            <div class="online">
                ● Server Online
            </div>

        </header>

        <main class="container">
            ${content}
        </main>

        <footer>
            <h3>NEWS PORTAL</h3>
            <p>Hệ thống quản lý và theo dõi truy cập</p>
            <p>NodeJS - Express Framework</p>
        </footer>

    </body>
    </html>
    `;
}

// Dữ liệu tin tức
const news = [
    {
        id: 1,
        title: 'Ứng dụng công nghệ AI trong học tập',
        category: 'Công nghệ',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=700',
        description:
            'Công nghệ AI hỗ trợ tìm kiếm thông tin và nâng cao hiệu quả học tập.'
    },
    {
        id: 2,
        title: 'Lập trình NodeJS và Express',
        category: 'Lập trình',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=700',
        description:
            'Express giúp xây dựng Web Server và phát triển ứng dụng web.'
    },
    {
        id: 3,
        title: 'Chuyển đổi số trong giáo dục',
        category: 'Giáo dục',
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=700',
        description:
            'Các nền tảng trực tuyến mang đến nhiều phương pháp học tập mới.'
    },
    {
        id: 4,
        title: 'Bảo mật thông tin trên Internet',
        category: 'Bảo mật',
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=700',
        description:
            'Bảo vệ dữ liệu cá nhân và sử dụng Internet an toàn.'
    },
    {
        id: 5,
        title: 'Khám phá công nghệ điện toán đám mây',
        category: 'Cloud Computing',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=700',
        description:
            'Điện toán đám mây hỗ trợ triển khai và vận hành ứng dụng trực tuyến.'
    },
    {
        id: 6,
        title: 'Xu hướng phát triển website hiện đại',
        category: 'Web Development',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700',
        description:
            'Xây dựng website thân thiện, responsive và dễ sử dụng.'
    }
];

// Trang chủ - HTTP 200
app.get('/', (req, res) => {

    res.status(200).send(layout('Trang chủ', `

        <section class="hero">

            <span class="tag">
                EXPRESS MIDDLEWARE SYSTEM
            </span>

            <h1>NEWS PORTAL</h1>

            <h2>Hệ thống tin tức và quản trị</h2>

            <p>
                Theo dõi tin tức, quản lý truy cập
                và giám sát hoạt động máy chủ.
            </p>

            <a class="button" href="/news">
                Khám phá tin tức
            </a>

            <a class="button secondary" href="/stats">
                Xem thống kê
            </a>

        </section>

        <section class="dashboard">

            <div class="stat-card">
                <div class="icon">📊</div>
                <p>Tổng yêu cầu</p>
                <h2>${requestCount}</h2>
            </div>

            <div class="stat-card">
                <div class="icon">📰</div>
                <p>Tin tức</p>
                <h2>${news.length}</h2>
            </div>

            <div class="stat-card">
                <div class="icon">🖥️</div>
                <p>Máy chủ</p>
                <h2 class="green">Online</h2>
            </div>

            <div class="stat-card">
                <div class="icon">🔐</div>
                <p>Quản trị</p>
                <h2>Admin</h2>
            </div>

        </section>

        <section class="panel">

            <h2>Đăng nhập quản trị</h2>

            <p>Nhập mã truy cập để mở trang Admin.</p>

            <form action="/admin" method="POST">

                <input
                    type="password"
                    name="code"
                    placeholder="Nhập mã truy cập"
                    required
                >

                <button type="submit">
                    Truy cập quản trị
                </button>

            </form>

        </section>

        <section class="panel">

            <h2>Kiểm thử HTTP Status</h2>

            <div class="test-buttons">

                <a class="button success" href="/news">
                    HTTP 200
                </a>

                <a class="button warning" href="/admin">
                    HTTP 403
                </a>

                <a class="button danger" href="/not-found">
                    HTTP 404
                </a>

            </div>

        </section>

    `));

});

// Trang tin tức - HTTP 200
app.get('/news', (req, res) => {

    const cards = news.map(item => `

        <article class="news-card">

            <div class="news-image">

                <img
                    src="${item.image}"
                    alt="${item.title}"
                    onerror="this.style.display='none'"
                >

            </div>

            <div class="news-content">

                <span class="tag">
                    ${item.category}
                </span>

                <h3>${item.title}</h3>

                <p>${item.description}</p>

            </div>

        </article>

    `).join('');

    res.status(200).send(layout('Tin tức', `

        <section class="page-heading">

            <span class="tag">HTTP 200 - OK</span>

            <h1>TIN TỨC MỚI</h1>

            <p>
                Tổng cộng ${news.length} bài viết
            </p>

        </section>

        <div class="news-grid">
            ${cards}
        </div>

    `));

});

// Nội dung trang quản trị
function adminPage(req, res) {

    res.status(200).send(layout('Quản trị', `

        <section class="page-heading">

            <span class="tag">HTTP 200 - OK</span>

            <h1>ADMIN DASHBOARD</h1>

            <p>Truy cập quản trị thành công.</p>

        </section>

        <section class="panel">

            <h2 class="green">
                ✓ Mã truy cập hợp lệ
            </h2>

            <p>
                Bạn đã được cấp quyền vào
                trang quản trị giả lập.
            </p>

        </section>

        <div class="dashboard">

            <div class="stat-card">
                <div class="icon">📊</div>
                <p>Tổng yêu cầu</p>
                <h2>${requestCount}</h2>
            </div>

            <div class="stat-card">
                <div class="icon">📰</div>
                <p>Tổng tin tức</p>
                <h2>${news.length}</h2>
            </div>

            <div class="stat-card">
                <div class="icon">🔐</div>
                <p>Quyền truy cập</p>
                <h2 class="green">Admin</h2>
            </div>

            <div class="stat-card">
                <div class="icon">🖥️</div>
                <p>Trạng thái</p>
                <h2 class="green">Online</h2>
            </div>

        </div>

        <a class="button" href="/stats">
            Xem nhật ký truy cập
        </a>

        <a class="button secondary" href="/">
            Quay lại trang chủ
        </a>

    `));

}

// Trang quản trị - sử dụng Middleware
app.get('/admin', checkAdmin, adminPage);

app.post('/admin', checkAdmin, adminPage);

// Trang thống kê - HTTP 200
app.get('/stats', (req, res) => {

    const rows = requestLogs.map(log => `

        <tr>
            <td>${escapeHtml(log.time)}</td>

            <td>
                <span class="method">
                    ${escapeHtml(log.method)}
                </span>
            </td>

            <td>${escapeHtml(log.url)}</td>

            <td>
                <span class="status status-${log.status}">
                    ${log.status}
                </span>
            </td>
        </tr>

    `).join('');

    res.status(200).send(layout('Thống kê', `

        <section class="page-heading">

            <span class="tag">SERVER MONITOR</span>

            <h1>THỐNG KÊ TRUY CẬP</h1>

            <p>Theo dõi các yêu cầu gửi đến máy chủ.</p>

        </section>

        <section class="dashboard">

            <div class="stat-card">
                <p>Tổng yêu cầu</p>
                <h2>${requestCount}</h2>
            </div>

            <div class="stat-card">
                <p>HTTP 200</p>
                <h2 class="green">
                    ${statusCounts[200] || 0}
                </h2>
            </div>

            <div class="stat-card">
                <p>HTTP 403</p>
                <h2 class="orange">
                    ${statusCounts[403] || 0}
                </h2>
            </div>

            <div class="stat-card">
                <p>HTTP 404</p>
                <h2 class="red">
                    ${statusCounts[404] || 0}
                </h2>
            </div>

        </section>

        <section class="dashboard">

            <div class="stat-card">
                <p>GET Requests</p>
                <h2>${methodCounts.GET || 0}</h2>
            </div>

            <div class="stat-card">
                <p>POST Requests</p>
                <h2>${methodCounts.POST || 0}</h2>
            </div>

        </section>

        <section class="panel">

            <div class="table-heading">

                <h2>Nhật ký truy cập gần nhất</h2>

                <a class="button" href="/stats">
                    Làm mới
                </a>

            </div>

            <p>Hiển thị tối đa 30 yêu cầu đã hoàn thành.</p>

            <div class="table-wrapper">

                <table>

                    <thead>
                        <tr>
                            <th>Thời gian</th>
                            <th>Phương thức HTTP</th>
                            <th>Đường dẫn</th>
                            <th>Trạng thái</th>
                        </tr>
                    </thead>

                    <tbody>

                        ${rows || `
                            <tr>
                                <td colspan="4">
                                    Chưa có nhật ký
                                </td>
                            </tr>
                        `}

                    </tbody>

                </table>

            </div>

        </section>

    `));

});

// Xử lý lỗi HTTP 404
app.use((req, res) => {

    res.status(404).send(layout('Không tìm thấy', `

        <div class="error-box">

            <div class="error-number">404</div>

            <h1>KHÔNG TÌM THẤY TRANG</h1>

            <p>
                Đường dẫn ${escapeHtml(req.path)}
                không tồn tại.
            </p>

            <a class="button" href="/">
                Quay lại trang chủ
            </a>

        </div>

    `));

});

// Khởi động Web Server
app.listen(PORT, '0.0.0.0', () => {

    console.log('====================================');
    console.log('NEWS PORTAL - EXPRESS SERVER');
    console.log('Server khởi động thành công!');
    console.log('Cổng chạy: ' + PORT);
    console.log('Middleware đang hoạt động');
    console.log('====================================');

});