const express = require('express');
const router = express.Router();

const booksController = require('../controllers/books.controller');
const uploadMiddleware = require('../middlewares/upload.middleware');
const bookValidator = require('../validators/book.validator');
const authMiddleware = require('../middlewares/auth.middleware');

router.get('/', booksController.getAllBooks);
router.get('/:id', booksController.getBookById);

router.post(
  '/',
  authMiddleware.verifyToken,
  uploadMiddleware.single('cover'),
  bookValidator.validateBook,
  booksController.createBook
);

router.put(
  '/:id',
  authMiddleware.verifyToken,
  uploadMiddleware.single('cover'),
  bookValidator.validateBook,
  booksController.updateBook
);

router.delete('/:id', authMiddleware.verifyToken, booksController.deleteBook);

module.exports = router;