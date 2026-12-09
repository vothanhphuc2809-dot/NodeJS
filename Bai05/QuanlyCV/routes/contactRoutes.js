const express = require('express');
const router = express.Router();

const controller = require('../controllers/contactController');

router.get('/', controller.getContacts);
router.post('/add', controller.addContact);
router.get('/edit/:id', controller.editContact);
router.post('/update/:id', controller.updateContact);
router.post('/delete/:id', controller.deleteContact);

module.exports = router;
