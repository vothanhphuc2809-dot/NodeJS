const express = require('express');
const router = express.Router();

const gradeController = require('../controllers/gradeController');

router.get('/', gradeController.showForm);

router.post('/calculate', gradeController.calculateGrade);

module.exports = router;