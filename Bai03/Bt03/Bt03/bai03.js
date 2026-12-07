const fs = require('fs');
const path = require('path');

// Duong dan tap tin
const filePath = path.join(__dirname, 'thongtin.txt');

// Thong tin sinh vien
const content =
    'Ho ten: Võ Thành Phúc\n' +
    'Ma sinh vien: CDCNTT18A22\n';

console.log('\x1b[36m%s\x1b[0m',
    '========================================');
console.log('\x1b[36m%s\x1b[0m',
    '     PHUC - FILE SYSTEM MANAGEMENT');
console.log('\x1b[36m%s\x1b[0m',
    '========================================');

// Buoc 1: Tao tap tin
fs.writeFile(filePath, content, 'utf8', (err) => {

    if (err) {
        console.error('Loi tao tap tin:', err.message);
        return;
    }

    console.log('\x1b[32m%s\x1b[0m',
        '\n[1] Tao tap tin thongtin.txt thanh cong!');

    // Buoc 2: Doc noi dung tap tin
    fs.readFile(filePath, 'utf8', (err, data) => {

        if (err) {
            console.error('Loi doc tap tin:', err.message);
            return;
        }

        console.log('\x1b[33m%s\x1b[0m',
            '\n[2] Noi dung ban dau:');

        console.log('----------------------------------------');
        console.log(data.trimEnd());
        console.log('----------------------------------------');

        // Buoc 3: Ghi noi them ten lop
        fs.appendFile(
            filePath,
            'Lop: CD-CNTT18A\n',
            'utf8',
            (err) => {

                if (err) {
                    console.error(
                        'Loi cap nhat:', err.message
                    );
                    return;
                }

                console.log('\x1b[32m%s\x1b[0m',
                    '\n[3] Ghi noi ten lop thanh cong!');

                // Buoc 4: Doc lai tap tin
                fs.readFile(
                    filePath,
                    'utf8',
                    (err, updatedData) => {

                        if (err) {
                            console.error(
                                'Loi doc lai:', err.message
                            );
                            return;
                        }

                        console.log('\x1b[33m%s\x1b[0m',
                            '\n[4] Noi dung sau khi cap nhat:');

                        console.log(
                            '----------------------------------------'
                        );

                        console.log(updatedData.trimEnd());

                        console.log(
                            '----------------------------------------'
                        );

                        console.log('\x1b[32m%s\x1b[0m',
                            '\nHOAN THANH TAT CA CAC THAO TAC!');

                        console.log('\x1b[36m%s\x1b[0m',
                            '========================================');
                    }
                );
            }
        );
    });
});