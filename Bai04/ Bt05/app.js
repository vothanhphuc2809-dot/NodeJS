const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    const time = new Date().toLocaleString('vi-VN');

    console.log(
        `[${time}] ${req.method} ${req.originalUrl}`
    );

    next();
});

app.use(express.static(path.join(__dirname, 'public')));

const bookRoutes = require('./routes/bookRoutes');

app.use('/books', bookRoutes);

app.get('/', (req, res) => {
    res.redirect('/books');
});

app.use((req, res, next) => {
    const error = new Error('Trang ban tim khong ton tai!');
    error.status = 404;
    next(error);
});

app.use((err, req, res, next) => {
    console.error('SERVER ERROR:', err.stack);

    res.status(err.status || 500);

    res.render('error', {
        message: err.status === 404
            ? err.message
            : 'Da xay ra loi he thong. Vui long thu lai sau.'
    });
});

app.listen(PORT, () => {
    console.log(`Server dang chay tai http://localhost:${PORT}`);
});
