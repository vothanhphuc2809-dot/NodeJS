const mongoose = require('mongoose');

async function connectDB() {
    try {
        await mongoose.connect(
            'mongodb://127.0.0.1:27017/phonebook'
        );

        console.log('MongoDB connected successfully!');
    } catch (error) {
        console.error('MongoDB Error:', error.message);
        throw error;
    }
}

module.exports = connectDB;
