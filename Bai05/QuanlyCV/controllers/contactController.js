const Contact = require('../models/Contact');

// HIỂN THỊ DANH SÁCH LIÊN HỆ
exports.getContacts = async (req, res, next) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.render('index', { contacts });
    } catch (error) {
        next(error);
    }
};

// THÊM LIÊN HỆ
exports.addContact = async (req, res, next) => {
    try {
        const { name, phone, email } = req.body;
        await Contact.create({ name, phone, email });
        res.redirect('/contacts');
    } catch (error) {
        next(error);
    }
};

// HIỂN THỊ FORM SỬA
exports.editContact = async (req, res, next) => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (!contact) return res.status(404).send('Không tìm thấy liên hệ!');
        res.render('edit', { contact });
    } catch (error) {
        next(error);
    }
};

// CẬP NHẬT LIÊN HỆ
exports.updateContact = async (req, res, next) => {
    try {
        await Contact.findByIdAndUpdate(
            req.params.id,
            req.body,
            { runValidators: true }
        );
        res.redirect('/contacts');
    } catch (error) {
        next(error);
    }
};

// XÓA LIÊN HỆ
exports.deleteContact = async (req, res, next) => {
    try {
        await Contact.findByIdAndDelete(req.params.id);
        res.redirect('/contacts');
    } catch (error) {
        next(error);
    }
};

// API: LẤY TẤT CẢ LIÊN HỆ
exports.apiGetContacts = async (req, res, next) => {
    try {
        const contacts = await Contact.find();
        res.json(contacts);
    } catch (error) {
        next(error);
    }
};

// API: LẤY CHI TIẾT LIÊN HỆ
exports.apiGetContact = async (req, res, next) => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (!contact) {
            return res.status(404).json({ message: 'Không tìm thấy liên hệ!' });
        }
        res.json(contact);
    } catch (error) {
        next(error);
    }
};

// API: THÊM LIÊN HỆ
exports.apiAddContact = async (req, res, next) => {
    try {
        const contact = await Contact.create(req.body);
        res.status(201).json(contact);
    } catch (error) {
        next(error);
    }
};

// API: CẬP NHẬT LIÊN HỆ
exports.apiUpdateContact = async (req, res, next) => {
    try {
        const contact = await Contact.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!contact) {
            return res.status(404).json({ message: 'Không tìm thấy liên hệ!' });
        }
        res.json(contact);
    } catch (error) {
        next(error);
    }
};

// API: XÓA LIÊN HỆ
exports.apiDeleteContact = async (req, res, next) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);
        if (!contact) {
            return res.status(404).json({ message: 'Không tìm thấy liên hệ!' });
        }
        res.json({ message: 'Xóa liên hệ thành công!' });
    } catch (error) {
        next(error);
    }
};
