const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Tiêu đề không được để trống'],
        trim: true,
        minlength: [3, 'Tiêu đề phải có ít nhất 3 ký tự']
    },

    description: {
        type: String,
        default: '',
        trim: true
    },

    deadline: {
        type: Date,
        required: [true, 'Thời hạn không được để trống']
    },

    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'medium'
    },

    status: {
        type: String,
        enum: ['pending', 'in-progress', 'completed'],
        default: 'pending'
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Task', taskSchema);
