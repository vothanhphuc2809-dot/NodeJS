const express = require('express');
const path = require('path');
const products = require('./products');

const app = express();
const PORT = process.env.PORT || 3000;

// Sử dụng thư mục public
app.use(express.static(path.join(__dirname, 'public')));

// Định dạng tiền Việt Nam
function formatPrice(price) {
    return price.toLocaleString('vi-VN') + ' đ';
}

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

// Giao diện chung của website
function layout(title, content) {
    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport"
              content="width=device-width, initial-scale=1.0">

        <title>${escapeHtml(title)} | TECH STORE</title>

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
                <span class="online">● Hệ thống hoạt động</span>
            </nav>
        </header>

        <main class="container">
            ${content}
        </main>

        <footer>
            <h2>⚡ TECH STORE</h2>
            <p>Website tra cứu sản phẩm công nghệ</p>
            <p>Bài 02 - Express Framework - NodeJS</p>
        </footer>

    </body>
    </html>
    `;
}

// Hiển thị danh sách sản phẩm
function renderProducts(list, title, message = '') {

    const cards = list.map(product => `

        <article class="product-card">

            <div class="product-image">

                <span class="product-code">
                    ${product.id}
                </span>

                <img
                    class="product-photo"
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="this.outerHTML='<span class=&quot;product-icon&quot;>${product.icon}</span>'"
                >

            </div>

            <div class="product-content">

                <span class="category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p class="code">
                    Mã sản phẩm: ${product.id}
                </p>

                <p class="price">
                    ${formatPrice(product.price)}
                </p>

                <a class="button"
                   href="/products/${product.id}">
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

            <h1>KHÁM PHÁ<br>CÔNG NGHỆ</h1>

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

                <label>🔍 Tìm kiếm sản phẩm</label>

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

                <label>💰 Lọc theo giá tối đa</label>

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
                <p>Hiển thị ${list.length} sản phẩm</p>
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

                    <div class="empty-icon">🔍</div>

                    <h2>
                        ${escapeHtml(
                            message || 'Không tìm thấy sản phẩm!'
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

// Trang chủ
app.get('/', (req, res) => {

    res.redirect('/products');

});

// Yêu cầu 2: Hiển thị danh sách sản phẩm
app.get('/products', (req, res) => {

    res.send(
        renderProducts(products, 'Tất cả sản phẩm')
    );

});

// Yêu cầu 3: Xem chi tiết sản phẩm
app.get('/products/:id', (req, res) => {

    const id = req.params.id.toUpperCase();

    const product = products.find(p => p.id === id);

    // Xử lý sản phẩm không tồn tại
    if (!product) {

        return res.status(404).send(
            layout('Không tìm thấy sản phẩm', `

                <div class="empty">

                    <h1>404</h1>

                    <h2>Không tìm thấy sản phẩm!</h2>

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

    // Hiển thị thông tin sản phẩm
    res.send(layout(product.name, `

        <a class="reset" href="/products">
            ← Quay lại danh sách
        </a>

        <div class="detail">

            <div class="detail-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="this.outerHTML='<span>${product.icon}</span>'"
                >

            </div>

            <div class="detail-info">

                <span class="category">
                    ${product.category}
                </span>

                <h1>${product.name}</h1>

                <p class="detail-price">
                    ${formatPrice(product.price)}
                </p>

                <div class="info-row">
                    <span>Mã sản phẩm</span>
                    <strong>${product.id}</strong>
                </div>

                <div class="info-row">
                    <span>Tên sản phẩm</span>
                    <strong>${product.name}</strong>
                </div>

                <div class="info-row">
                    <span>Danh mục</span>
                    <strong>${product.category}</strong>
                </div>

                <div class="info-row">
                    <span>Giá sản phẩm</span>
                    <strong>${formatPrice(product.price)}</strong>
                </div>

                <a class="button" href="/products">
                    Xem sản phẩm khác
                </a>

            </div>

        </div>

    `));

});

// Yêu cầu 4: Tìm kiếm sản phẩm theo tên
app.get('/search', (req, res) => {

    const name = typeof req.query.name === 'string'
        ? req.query.name.trim()
        : '';

    // Kiểm tra từ khóa
    if (!name) {

        return res.status(400).send(
            renderProducts(
                [],
                'Tìm kiếm sản phẩm',
                'Vui lòng nhập tên sản phẩm!'
            )
        );

    }

    // Tìm kiếm không phân biệt chữ hoa, chữ thường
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

// Yêu cầu 5: Lọc sản phẩm theo giá
app.get('/filter', (req, res) => {

    const input = req.query.maxPrice;
    const maxPrice = Number(input);

    // Kiểm tra giá hợp lệ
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

    // Lọc sản phẩm theo giá tối đa
    const result = products.filter(product =>
        product.price <= maxPrice
    );

    res.send(
        renderProducts(
            result,
            'Sản phẩm có giá tối đa ' + formatPrice(maxPrice)
        )
    );

});

// Yêu cầu 6: Xử lý đường dẫn không tồn tại
app.use((req, res) => {

    res.status(404).send(
        layout('Lỗi 404', `

            <div class="empty">

                <h1>404</h1>

                <h2>Trang không tồn tại!</h2>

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

// Khởi động máy chủ
app.listen(PORT, '0.0.0.0', () => {

    console.log('======================================');
    console.log('TECH STORE - EXPRESS SERVER');
    console.log('Khởi động máy chủ thành công!');
    console.log('Tổng sản phẩm: ' + products.length);
    console.log('http://localhost:3000/products');
    console.log('======================================');

});