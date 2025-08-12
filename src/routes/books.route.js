const express = require('express');
const router = express.Router();
const bookController = require('../controllers/book.controller');
const validate = require('../middlewares/validate.middleware');
const bookSchema = require('../validators/book.validator');
const auth = require('../middlewares/auth.middleware');

router.post('/', auth, validate(bookSchema), bookController.createBook);
router.get('/', bookController.getBooks);
router.get('/:id', bookController.getBookById);
router.put('/:id', auth, validate(bookSchema), bookController.updateBook);
router.delete('/:id', auth, bookController.deleteBook);

module.exports = router;
