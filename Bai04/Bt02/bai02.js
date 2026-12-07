const express = require('express');
const path = require('path');
const fs = require('fs');
const products = require('./products');

const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// CẤU HÌNH THƯ MỤC PUBLIC
// ==========================================

const publicPath = path.join(__dirname, 'public');
const cssPath = path.join(publicPath, 'style.css');

app.use(express.static(publicPath));

// ==========================================
// CSS DỰ PHÒNG - SỬA LỖI NỀN TRẮNG RENDER
// ==========================================

const fallbackCSS = `
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background: #090e1a;
    color: #f1f5f9;
    line-height: 1.6;
    min-height: 100vh;
}

a {
    text-decoration: none;
    color: inherit;
}

header {
    background: #111827;
    border-bottom: 1px solid #293548;
    padding: 18px 6%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
}

.logo {
    font-size: 24px;
    font-weight: 800;
    color: #38bdf8;
}

nav {
    display: flex;
    align-items: center;
    gap: 22px;
}

nav a {
    color: #e2e8f0;
    font-size: 14px;
}

nav a:hover {
    color: #38bdf8;
}

.online {
    background: #123522;
    color: #4ade80;
    padding: 5px 12px;
    border-radius: 20px;
    font-size: 11px;
}

.container {
    max-width: 1200px;
    margin: auto;
    padding: 28px 20px 60px;
}

.hero {
    position: relative;
    overflow: hidden;
    padding: 50px 38px;
    border-radius: 18px;
    border: 1px solid #334155;
    background: linear-gradient(
        120deg,
        #142c45,
        #1e173b
    );
    min-height: 330px;
    margin-bottom: 25px;
}

.hero::after {
    content: "⚡";
    position: absolute;
    right: 8%;
    top: 10%;
    font-size: 150px;
    opacity: 0.15;
    pointer-events: none;
}

.hero-label {
    color: #38bdf8;
    font-size: 12px;
    letter-spacing: 3px;
    font-weight: bold;
}

.hero h1 {
    font-size: 48px;
    line-height: 1.1;
    margin: 25px 0 18px;
    color: #f8fafc;
}

.hero p {
    color: #cbd5e1;
    max-width: 500px;
    margin-bottom: 25px;
    font-size: 15px;
}

.button,
button {
    display: inline-block;
    background: linear-gradient(
        135deg,
        #0284c7,
        #2563eb
    );
    color: white;
    border: none;
    border-radius: 8px;
    padding: 12px 18px;
    font-size: 14px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.2s;
}

.button:hover,
button:hover {
    filter: brightness(1.2);
    transform: translateY(-2px);
}

.statistics {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
    margin-bottom: 24px;
}

.stat-card {
    background: #111827;
    border: 1px solid #334155;
    border-radius: 12px;
    padding: 22px;
    display: flex;
    align-items: center;
    gap: 18px;
}

.stat-icon {
    font-size: 27px;
    background: #1e293b;
    border-radius: 10px;
    padding: 15px;
}

.stat-card p {
    font-size: 13px;
    color: #94a3b8;
}

.stat-card h2 {
    font-size: 28px;
    color: #38bdf8;
}

.tools {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
    margin-bottom: 30px;
}

.tools form {
    background: #111827;
    border: 1px solid #334155;
    padding: 20px;
    border-radius: 12px;
}

.tools label {
    display: block;
    font-size: 14px;
    font-weight: bold;
    margin-bottom: 10px;
}

.input-group {
    display: flex;
    gap: 10px;
}

input {
    width: 100%;
    min-width: 0;
    background: #090e1a;
    border: 1px solid #334155;
    border-radius: 7px;
    padding: 12px;
    color: #f1f5f9;
    outline: none;
}

input:focus {
    border-color: #38bdf8;
}

.input-group button {
    white-space: nowrap;
}

.section-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
    margin-bottom: 25px;
}

.section-heading h2 {
    font-size: 26px;
}

.section-heading p {
    color: #94a3b8;
    font-size: 14px;
}

.reset {
    display: inline-block;
    padding: 10px 15px;
    border: 1px solid #334155;
    border-radius: 7px;
    color: #38bdf8;
    font-size: 13px;
}

.reset:hover {
    background: #1e293b;
}

.product-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
}

.product-card {
    background: #111827;
    border: 1px solid #334155;
    border-radius: 14px;
    overflow: hidden;
    transition: 0.25s;
}

.product-card:hover {
    transform: translateY(-5px);
    border-color: #38bdf8;
    box-shadow: 0 10px 25px rgba(0,0,0,0.3);
}

.product-image {
    height: 210px;
    position: relative;
    background: white;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 18px;
}

.product-photo {
    width: 100%;
    height: 100%;
    object-fit: contain;
}

.product-icon {
    font-size: 75px;
}

.product-code {
    position: absolute;
    top: 12px;
    left: 12px;
    background: #111827;
    color: white;
    font-size: 11px;
    padding: 5px 10px;
    border-radius: 6px;
    z-index: 1;
}

.product-content {
    padding: 18px;
}

.category {
    display: inline-block;
    color: #38bdf8;
    background: #123047;
    padding: 4px 10px;
    font-size: 11px;
    border-radius: 20px;
    margin-bottom: 12px;
}

.product-content h3 {
    font-size: 17px;
    margin-bottom: 10px;
    min-height: 50px;
}

.code {
    color: #94a3b8;
    font-size: 12px;
    margin-bottom: 10px;
}

.price {
    color: #38bdf8;
    font-weight: bold;
    font-size: 21px;
    margin-bottom: 18px;
}

.product-content .button {
    display: block;
    text-align: center;
    width: 100%;
}

.detail {
    display: grid;
    grid-template-columns: 1fr 1fr;
    background: #111827;
    border: 1px solid #334155;
    border-radius: 16px;
    overflow: hidden;
    margin-top: 24px;
}

.detail-image {
    min-height: 400px;
    background: white;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px;
}

.detail-image img {
    width: 100%;
    max-height: 400px;
    object-fit: contain;
}

.detail-image span {
    font-size: 100px;
}

.detail-info {
    padding: 35px;
}

.detail-info h1 {
    font-size: 30px;
    margin-bottom: 15px;
}

.detail-price {
    color: #38bdf8;
    font-size: 30px;
    font-weight: bold;
    margin-bottom: 25px;
}

.info-row {
    display: flex;
    justify-content: space-between;
    gap: 15px;
    padding: 15px 0;
    border-bottom: 1px solid #334155;
}

.info-row span {
    color: #94a3b8;
}

.info-row strong {
    text-align: right;
}

.detail-info .button {
    margin-top: 25px;
}

.empty {
    text-align: center;
    background: #111827;
    border: 1px solid #334155;
    border-radius: 15px;
    padding: 65px 25px;
}

.empty-icon {
    font-size: 65px;
}

.empty h1 {
    font-size: 95px;
    color: #38bdf8;
}

.empty h2 {
    margin: 15px 0;
}

.empty p {
    color: #94a3b8;
    margin-bottom: 25px;
}

footer {
    background: #111827;
    border-top: 1px solid #334155;
    padding: 35px 20px;
    text-align: center;
}

footer h2 {
    color: #38bdf8;
    margin-bottom: 10px;
}

footer p {
    color: #94a3b8;
    font-size: 13px;
    margin: 5px 0;
}

@media (max-width: 1000px) {
    .product-grid {
        grid-template-columns: repeat(3, 1fr);
    }
}

@media (max-width: 768px) {
    .product-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .statistics {
        grid-template-columns: 1fr;
    }

    .tools {
        grid-template-columns: 1fr;
    }

    .detail {
        grid-template-columns: 1fr;
    }

    .hero h1 {
        font-size: 36px;
    }

    .hero::after {
        font-size: 100px;
    }

    header {
        justify-content: center;
    }
}

@media (max-width: 480px) {
    .product-grid {
        grid-template-columns: 1fr;
    }

    .hero {
        padding: 35px 22px;
    }

    .hero h1 {
        font-size: 30px;
    }

    nav {
        gap: 10px;
        flex-wrap: wrap;
        justify-content: center;
    }

    .section-heading {
        align-items: flex-start;
        flex-direction: column;
    }

    .detail-info {
        padding: 20px;
    }
}
`;

// ==========================================
// TỰ ĐỘNG CUNG CẤP CSS NẾU THIẾU FILE GỐC
// ==========================================

app.get('/style.css', (req, res) => {
    res.type('text/css');

    if (fs.existsSync(cssPath)) {
        return res.sendFile(cssPath);
    }

    console.log('Đang sử dụng CSS dự phòng');
    res.send(fallbackCSS);
});

// ==========================================
// ĐỊNH DẠNG TIỀN VIỆT NAM
// ==========================================

function formatPrice(price) {
    return Number(price).toLocaleString('vi-VN') + ' đ';
}

// ==========================================
// BẢO VỆ NỘI DUNG HTML
// ==========================================

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[char]));
}

// ==========================================
// GIAO DIỆN CHUNG
// ==========================================

function layout(title, content) {
    return `
    <!DOCTYPE html>
    <html lang="vi">

    <head>
        <meta charset="UTF-8">

        <meta name="viewport"
              content="width=device-width, initial-scale=1.0">

        <title>
            ${escapeHtml(title)} | TECH STORE
        </title>

        <style>
            ${fallbackCSS}
        </style>

        <link rel="stylesheet" href="/style.css">
    </head>

    <body>

        <header>

            <a class="logo" href="/products">
                ⚡ TECH STORE
            </a>

            <nav>
                <a href="/">Trang chủ</a>

                <a href="/products">Sản phẩm</a>

                <span class="online">
                    ● Hệ thống hoạt động
                </span>
            </nav>

        </header>

        <main class="container">
            ${content}
        </main>

        <footer>

            <h2>⚡ TECH STORE</h2>

            <p>
                Website tra cứu sản phẩm công nghệ
            </p>

            <p>
                Bài 02 - Express Framework - NodeJS
            </p>

        </footer>

    </body>

    </html>
    `;
}

// ==========================================
// HIỂN THỊ DANH SÁCH SẢN PHẨM
// ==========================================

function renderProducts(list, title, message = '') {

    const cards = list.map(product => `

        <article class="product-card">

            <div class="product-image">

                <span class="product-code">
                    ${escapeHtml(product.id)}
                </span>

                <img
                    class="product-photo"
                    src="${escapeHtml(product.image || '')}"
                    alt="${escapeHtml(product.name)}"
                    onerror="this.hidden=true; this.nextElementSibling.hidden=false;"
                >

                <span class="product-icon" hidden>
                    ${escapeHtml(product.icon || '📦')}
                </span>

            </div>

            <div class="product-content">

                <span class="category">
                    ${escapeHtml(product.category)}
                </span>

                <h3>
                    ${escapeHtml(product.name)}
                </h3>

                <p class="code">
                    Mã sản phẩm:
                    ${escapeHtml(product.id)}
                </p>

                <p class="price">
                    ${formatPrice(product.price)}
                </p>

                <a class="button"
                   href="/products/${encodeURIComponent(product.id)}">

                    Xem chi tiết →

                </a>

            </div>

        </article>

    `).join('');

    return layout(title, `

        <section class="hero">

            <span class="hero-label">
                PRODUCT MANAGEMENT SYSTEM
            </span>

            <h1>
                KHÁM PHÁ<br>
                CÔNG NGHỆ
            </h1>

            <p>
                Tìm kiếm, tra cứu và khám phá các sản phẩm
                công nghệ một cách nhanh chóng.
            </p>

            <a class="button" href="#products">
                Khám phá sản phẩm ↓
            </a>

        </section>

        <section class="statistics">

            <div class="stat-card">

                <span class="stat-icon">📦</span>

                <div>
                    <p>Tổng sản phẩm</p>

                    <h2>${products.length}</h2>
                </div>

            </div>

            <div class="stat-card">

                <span class="stat-icon">📂</span>

                <div>

                    <p>Danh mục</p>

                    <h2>
                        ${new Set(
                            products.map(p => p.category)
                        ).size}
                    </h2>

                </div>

            </div>

            <div class="stat-card">

                <span class="stat-icon">🔍</span>

                <div>

                    <p>Kết quả hiển thị</p>

                    <h2>${list.length}</h2>

                </div>

            </div>

        </section>

        <section class="tools">

            <form action="/search" method="GET">

                <label>
                    🔍 Tìm kiếm sản phẩm
                </label>

                <div class="input-group">

                    <input
                        type="text"
                        name="name"
                        placeholder="Nhập tên sản phẩm..."
                        required
                    >

                    <button type="submit">
                        Tìm kiếm
                    </button>

                </div>

            </form>

            <form action="/filter" method="GET">

                <label>
                    💰 Lọc theo giá tối đa
                </label>

                <div class="input-group">

                    <input
                        type="number"
                        name="maxPrice"
                        placeholder="Ví dụ: 5000000"
                        min="0"
                        required
                    >

                    <button type="submit">
                        Lọc giá
                    </button>

                </div>

            </form>

        </section>

        <div class="section-heading" id="products">

            <div>

                <h2>${escapeHtml(title)}</h2>

                <p>
                    Hiển thị ${list.length} sản phẩm
                </p>

            </div>

            <a class="reset" href="/products">
                ↻ Tất cả sản phẩm
            </a>

        </div>

        ${list.length > 0
            ? `
                <div class="product-grid">
                    ${cards}
                </div>
            `
            : `
                <div class="empty">

                    <div class="empty-icon">
                        🔍
                    </div>

                    <h2>
                        ${escapeHtml(
                            message ||
                            'Không tìm thấy sản phẩm!'
                        )}
                    </h2>

                    <p>
                        Vui lòng kiểm tra thông tin
                        và thử lại.
                    </p>

                    <a class="button" href="/products">
                        Quay lại danh sách
                    </a>

                </div>
            `
        }

    `);
}

// ==========================================
// TRANG CHỦ
// ==========================================

app.get('/', (req, res) => {

    res.redirect('/products');

});

// ==========================================
// HIỂN THỊ TẤT CẢ SẢN PHẨM
// ==========================================

app.get('/products', (req, res) => {

    res.send(
        renderProducts(
            products,
            'Tất cả sản phẩm'
        )
    );

});

// ==========================================
// XEM CHI TIẾT SẢN PHẨM
// ==========================================

app.get('/products/:id', (req, res) => {

    const id = req.params.id.toUpperCase();

    const product = products.find(
        p => String(p.id).toUpperCase() === id
    );

    if (!product) {

        return res.status(404).send(

            layout('Không tìm thấy sản phẩm', `

                <div class="empty">

                    <h1>404</h1>

                    <h2>
                        Không tìm thấy sản phẩm!
                    </h2>

                    <p>
                        Mã sản phẩm ${escapeHtml(id)}
                        không tồn tại trong hệ thống.
                    </p>

                    <a class="button" href="/products">
                        Quay lại danh sách
                    </a>

                </div>

            `)

        );

    }

    res.send(layout(product.name, `

        <a class="reset" href="/products">
            ← Quay lại danh sách
        </a>

        <div class="detail">

            <div class="detail-image">

                <img
                    src="${escapeHtml(product.image || '')}"
                    alt="${escapeHtml(product.name)}"
                    onerror="this.hidden=true; this.nextElementSibling.hidden=false;"
                >

                <span hidden>
                    ${escapeHtml(product.icon || '📦')}
                </span>

            </div>

            <div class="detail-info">

                <span class="category">
                    ${escapeHtml(product.category)}
                </span>

                <h1>
                    ${escapeHtml(product.name)}
                </h1>

                <p class="detail-price">
                    ${formatPrice(product.price)}
                </p>

                <div class="info-row">

                    <span>Mã sản phẩm</span>

                    <strong>
                        ${escapeHtml(product.id)}
                    </strong>

                </div>

                <div class="info-row">

                    <span>Tên sản phẩm</span>

                    <strong>
                        ${escapeHtml(product.name)}
                    </strong>

                </div>

                <div class="info-row">

                    <span>Danh mục</span>

                    <strong>
                        ${escapeHtml(product.category)}
                    </strong>

                </div>

                <div class="info-row">

                    <span>Giá sản phẩm</span>

                    <strong>
                        ${formatPrice(product.price)}
                    </strong>

                </div>

                <a class="button" href="/products">
                    Xem sản phẩm khác
                </a>

            </div>

        </div>

    `));

});

// ==========================================
// TÌM KIẾM SẢN PHẨM THEO TÊN
// ==========================================

app.get('/search', (req, res) => {

    const name =
        typeof req.query.name === 'string'
            ? req.query.name.trim()
            : '';

    if (!name) {

        return res.status(400).send(

            renderProducts(
                [],
                'Tìm kiếm sản phẩm',
                'Vui lòng nhập tên sản phẩm!'
            )

        );

    }

    const result = products.filter(product =>

        product.name.toLowerCase().includes(
            name.toLowerCase()
        )

    );

    res.send(

        renderProducts(
            result,
            'Kết quả tìm kiếm: ' + name
        )

    );

});

// ==========================================
// LỌC SẢN PHẨM THEO GIÁ
// ==========================================

app.get('/filter', (req, res) => {

    const input = req.query.maxPrice;

    const maxPrice = Number(input);

    if (
        typeof input !== 'string' ||
        input.trim() === '' ||
        !Number.isFinite(maxPrice) ||
        maxPrice < 0
    ) {

        return res.status(400).send(

            renderProducts(
                [],
                'Lọc sản phẩm',
                'Mức giá không hợp lệ!'
            )

        );

    }

    const result = products.filter(product =>

        product.price <= maxPrice

    );

    res.send(

        renderProducts(

            result,

            'Sản phẩm có giá tối đa ' +
            formatPrice(maxPrice)

        )

    );

});

// ==========================================
// XỬ LÝ ĐƯỜNG DẪN KHÔNG TỒN TẠI
// ==========================================

app.use((req, res) => {

    res.status(404).send(

        layout('Lỗi 404', `

            <div class="empty">

                <h1>404</h1>

                <h2>
                    Trang không tồn tại!
                </h2>

                <p>
                    Đường dẫn bạn truy cập không hợp lệ.
                </p>

                <a class="button" href="/products">
                    Về trang chủ
                </a>

            </div>

        `)

    );

});

// ==========================================
// KHỞI ĐỘNG MÁY CHỦ
// ==========================================

app.listen(PORT, '0.0.0.0', () => {

    console.log('======================================');

    console.log('TECH STORE - EXPRESS SERVER');

    console.log('Khởi động máy chủ thành công!');

    console.log('Tổng sản phẩm: ' + products.length);

    console.log('PORT: ' + PORT);

    console.log(
        'CSS: ' +
        (
            fs.existsSync(cssPath)
                ? 'Đang sử dụng CSS gốc'
                : 'Đang sử dụng CSS dự phòng'
        )
    );

    console.log(
        'http://localhost:' + PORT + '/products'
    );

    console.log('======================================');

});
