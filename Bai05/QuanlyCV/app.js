const express = require('express');
const path = require('path');
require('dotenv').config();

// Kết nối MongoDB
const connectDB = require('./config/db');

const contactRoutes = require('./routes/contactRoutes');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Cấu hình thư mục public
app.use(express.static(path.join(__dirname, 'public')));

// Trang chủ
app.get('/', (req, res) => {
    res.redirect('/contacts');
});

// Routes giao diện
app.use('/contacts', contactRoutes);

// Routes RESTful API
app.use('/api/contacts', apiRoutes);

// Trang không tìm thấy
app.use((req, res) => {
    res.status(404).send('404 - Không tìm thấy trang!');
});

// Xử lý lỗi
app.use((err, req, res, next) => {
    console.error('Server Error:', err);
    res.status(500).send('500 - Lỗi máy chủ!');
});

// Khởi động server sau khi kết nối MongoDB
async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log('================================');
            console.log('PHONE BOOK APPLICATION');
            console.log('MongoDB connected successfully!');
            console.log(`Server running at http://localhost:${PORT}`);
            console.log('================================');
        });
    } catch (error) {
        console.error('Không thể khởi động server:', error.message);
        process.exit(1);
    }
}

startServer();

module.exports = app;
