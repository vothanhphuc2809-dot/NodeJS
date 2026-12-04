const express = require('express');
const router = express.Router();

const bookController = require('../controllers/bookController');

router.get('/', bookController.index);

router.get('/add', bookController.showCreate);

router.post('/add', bookController.create);

router.get('/:id', bookController.detail);

router.get('/edit/:id', bookController.showEdit);

router.post('/edit/:id', bookController.update);

router.post('/delete/:id', bookController.delete);

module.exports = router;
