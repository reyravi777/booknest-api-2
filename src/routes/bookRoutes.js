const express = require('express');
const router = express.Router();

const bookController = require('../controllers/bookController');
const { authenticate, authorizeAdmin } = require('../middlewares/auth');
const { validateBook } = require('../validators/bookValidators');

/**
 * @swagger
 * tags:
 *   name: Books
 *   description: API endpoints for managing books
 *
 * components:
 *   schemas:
 *     Book:
 *       type: object
 *       required:
 *         - title
 *         - author
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated id of the book
 *         title:
 *           type: string
 *           description: The title of the book
 *         author:
 *           type: string
 *           description: The author of the book
 *         publishedYear:
 *           type: string
 *           format:
 * /books:
 *   get:
 *     summary: Retrieve a list of books
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Books
 *     responses:
 *       200:
 *         description: A list of books
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Book'
 *       401:
 *         description: Unauthorized
 */
router.get('/', authenticate, bookController.getAllBooks);

/**
 * @swagger
 * /books:
 *   post:
 *     summary: Create a new book
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Books
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Book'
 *     responses:
 *       201:
 *         description: Book created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Book'
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 */
router.post('/', authenticate, validateBook, bookController.createBook);


router.put('/:id', authenticate, validateBook, bookController.updateBook);
/**
 * @swagger
 * /books/{id}:
 *   put:
 *     summary: Update an existing book
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Books
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The id of the book to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Book'
 *     responses:
 *       200:
 *         description: Book updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Book'
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 */
router.delete('/:id', authenticate, authorizeAdmin, bookController.deleteBook);

module.exports = router;