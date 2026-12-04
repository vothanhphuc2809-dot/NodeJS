const Book = require('../models/bookModel');

exports.index = (req, res) => {
    const keyword = req.query.keyword || '';

    const books = keyword
        ? Book.search(keyword)
        : Book.getAll();

    res.render('index', {
        books,
        keyword
    });
};

exports.detail = (req, res, next) => {
    const book = Book.getById(req.params.id);

    if (!book) {
        const error = new Error('Khong tim thay sach!');
        error.status = 404;
        return next(error);
    }

    res.render('detail', { book });
};

exports.showCreate = (req, res) => {
    res.render('form', {
        title: 'Them sach moi',
        action: '/books/add',
        book: null,
        error: null
    });
};

function validateBook(data) {
    const { id, name, author, category, year, quantity } = data;

    if (![id, name, author, category, year, quantity]
        .every(value => String(value ?? '').trim() !== '')) {
        return 'Vui long nhap day du thong tin sach!';
    }

    if (!Number.isInteger(Number(year)) ||
        Number(year) < 1 ||
        Number(year) > new Date().getFullYear()) {
        return 'Nam xuat ban khong hop le!';
    }

    if (!Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
        return 'So luong phai la so nguyen khong am!';
    }

    return null;
}

exports.create = (req, res, next) => {
    const errorMessage = validateBook(req.body);

    if (errorMessage) {
        return res.status(400).render('form', {
            title: 'Them sach moi',
            action: '/books/add',
            book: req.body,
            error: errorMessage
        });
    }

    const id = req.body.id.trim();

    if (Book.getById(id)) {
        return res.status(400).render('form', {
            title: 'Them sach moi',
            action: '/books/add',
            book: req.body,
            error: 'Ma sach da ton tai!'
        });
    }

    Book.create({
        id,
        name: req.body.name.trim(),
        author: req.body.author.trim(),
        category: req.body.category.trim(),
        year: Number(req.body.year),
        quantity: Number(req.body.quantity)
    });

    res.redirect('/books');
};

exports.showEdit = (req, res, next) => {
    const book = Book.getById(req.params.id);

    if (!book) {
        const error = new Error('Khong tim thay sach!');
        error.status = 404;
        return next(error);
    }

    res.render('form', {
        title: 'Cap nhat sach',
        action: `/books/edit/${book.id}`,
        book,
        error: null
    });
};

exports.update = (req, res, next) => {
    const oldBook = Book.getById(req.params.id);

    if (!oldBook) {
        const error = new Error('Khong tim thay sach!');
        error.status = 404;
        return next(error);
    }

    const data = { ...req.body, id: oldBook.id };
    const errorMessage = validateBook(data);

    if (errorMessage) {
        return res.status(400).render('form', {
            title: 'Cap nhat sach',
            action: `/books/edit/${oldBook.id}`,
            book: data,
            error: errorMessage
        });
    }

    const updated = {
        id: oldBook.id,
        name: data.name.trim(),
        author: data.author.trim(),
        category: data.category.trim(),
        year: Number(data.year),
        quantity: Number(data.quantity)
    };

    Book.update(oldBook.id, updated);

    res.redirect('/books');
};

exports.delete = (req, res, next) => {
    const deleted = Book.delete(req.params.id);

    if (!deleted) {
        const error = new Error('Khong tim thay sach de xoa!');
        error.status = 404;
        return next(error);
    }

    res.redirect('/books');
};
