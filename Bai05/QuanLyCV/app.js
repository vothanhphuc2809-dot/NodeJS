const express = require('express');

const app = express();

const taskRoutes = require('./routes/taskRoutes');

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Quan Ly Cong Viec API is running!'
    });
});

app.use('/api/tasks', taskRoutes);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API không tồn tại'
    });
});

app.use((err, req, res, next) => {
    console.error(err);

    if (err.name === 'CastError') {
        return res.status(400).json({
            success: false,
            message: 'ID không hợp lệ'
        });
    }

    if (err instanceof SyntaxError && err.status === 400) {
        return res.status(400).json({
            success: false,
            message: 'Dữ liệu JSON không hợp lệ'
        });
    }

    res.status(500).json({
        success: false,
        message: 'Lỗi máy chủ',
        error: err.message
    });
});

module.exports = app;
