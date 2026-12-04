const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

const gradeRoutes = require('./routes/gradeRoutes');

app.use('/', gradeRoutes);

app.use((req, res, next) => {
    const error = new Error('Trang ban tim khong ton tai!');
    error.status = 404;
    next(error);
});

app.use((err, req, res, next) => {
    console.error(err.message);

    res.status(err.status || 500);

    res.render('index', {
        error: err.message,
        oldData: {}
    });
});

app.listen(PORT, () => {
    console.log(`Server dang chay tai http://localhost:${PORT}`);
});
