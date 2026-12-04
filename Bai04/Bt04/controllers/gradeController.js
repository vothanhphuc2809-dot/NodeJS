exports.showForm = (req, res) => {
    res.render('index', {
        error: null,
        oldData: {}
    });
};

exports.calculateGrade = (req, res, next) => {
    try {
        const { fullname, regular, midterm, final } = req.body;

        // Kiem tra ho ten
        if (!fullname || !fullname.trim()) {
            const error = new Error('Vui long nhap ho ten sinh vien!');
            error.status = 400;
            throw error;
        }

        // Kiem tra diem
        const scores = [regular, midterm, final];

        if (scores.some(score => score === undefined || score.trim() === '')) {
            const error = new Error('Vui long nhap day du cac cot diem!');
            error.status = 400;
            throw error;
        }

        const regularScore = Number(regular);
        const midtermScore = Number(midterm);
        const finalScore = Number(final);

        const validScores = [regularScore, midtermScore, finalScore];

        if (validScores.some(score =>
            !Number.isFinite(score) || score < 0 || score > 10
        )) {
            const error = new Error('Diem phai la so tu 0 den 10!');
            error.status = 400;
            throw error;
        }

        // Tinh diem trung binh theo trong so
        const average = (
            regularScore * 0.2 +
            midtermScore * 0.3 +
            finalScore * 0.5
        );

        // Xep loai hoc tap
        let classification;

        if (average >= 8.5) {
            classification = 'Gioi';
        } else if (average >= 7) {
            classification = 'Kha';
        } else if (average >= 5) {
            classification = 'Trung binh';
        } else {
            classification = 'Yeu';
        }

        // Hien thi ket qua
        res.render('result', {
            fullname: fullname.trim(),
            regular: regularScore,
            midterm: midtermScore,
            final: finalScore,
            average: average.toFixed(2),
            classification
        });

    } catch (error) {
        next(error);
    }
};
