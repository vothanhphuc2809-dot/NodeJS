const express = require('express');
const router = express.Router();

const controller = require('../controllers/contactController');

router.get('/', controller.apiGetContacts);
router.get('/:id', controller.apiGetContact);
router.post('/', controller.apiAddContact);
router.put('/:id', controller.apiUpdateContact);
router.delete('/:id', controller.apiDeleteContact);

module.exports = router;
