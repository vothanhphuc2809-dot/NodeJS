let books = [
    {
        id: 'S001',
        name: 'Dac Nhan Tam',
        author: 'Dale Carnegie',
        category: 'Ky nang song',
        year: 2020,
        quantity: 15
    },
    {
        id: 'S002',
        name: 'Nha Gia Kim',
        author: 'Paulo Coelho',
        category: 'Tieu thuyet',
        year: 2019,
        quantity: 12
    },
    {
        id: 'S003',
        name: 'Tuoi Tre Dang Gia Bao Nhieu',
        author: 'Rosie Nguyen',
        category: 'Ky nang song',
        year: 2018,
        quantity: 20
    },
    {
        id: 'S004',
        name: 'Mat Biec',
        author: 'Nguyen Nhat Anh',
        category: 'Tieu thuyet',
        year: 2017,
        quantity: 10
    },
    {
        id: 'S005',
        name: 'Lap Trinh JavaScript',
        author: 'Nguyen Van A',
        category: 'Cong nghe',
        year: 2022,
        quantity: 8
    },
    {
        id: 'S006',
        name: 'Clean Code',
        author: 'Robert C. Martin',
        category: 'Cong nghe',
        year: 2021,
        quantity: 7
    },
    {
        id: 'S007',
        name: 'Harry Potter',
        author: 'J.K. Rowling',
        category: 'Phieu luu',
        year: 2016,
        quantity: 14
    },
    {
        id: 'S008',
        name: 'Cho Toi Xin Mot Ve Di Tuoi Tho',
        author: 'Nguyen Nhat Anh',
        category: 'Van hoc',
        year: 2015,
        quantity: 18
    },
    {
        id: 'S009',
        name: 'Think and Grow Rich',
        author: 'Napoleon Hill',
        category: 'Kinh doanh',
        year: 2020,
        quantity: 9
    },
    {
        id: 'S010',
        name: 'The Psychology of Money',
        author: 'Morgan Housel',
        category: 'Kinh te',
        year: 2023,
        quantity: 11
    }
];

exports.getAll = () => books;

exports.getById = (id) => {
    return books.find(book => book.id === id);
};

exports.search = (keyword) => {
    const key = keyword.toLowerCase();

    return books.filter(book =>
        book.id.toLowerCase().includes(key) ||
        book.name.toLowerCase().includes(key) ||
        book.author.toLowerCase().includes(key) ||
        book.category.toLowerCase().includes(key)
    );
};

exports.create = (book) => {
    books.push(book);
};

exports.update = (id, newBook) => {
    const index = books.findIndex(book => book.id === id);

    if (index === -1) return false;

    books[index] = newBook;
    return true;
};

exports.delete = (id) => {
    const index = books.findIndex(book => book.id === id);

    if (index === -1) return false;

    books.splice(index, 1);
    return true;
};
