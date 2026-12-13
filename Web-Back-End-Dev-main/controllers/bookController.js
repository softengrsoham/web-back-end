import Book from '../models/Book.js';
import asyncHandler from '../utils/asyncHandler.js';


export const getBooks = asyncHandler(async (req, res) => {
  const books = await Book.find();
  res.json({ success: true, data: books });
});

export const getBookById = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) {
    res.status(404);
    throw new Error('Book not found');
  }
  res.json({ success: true, data: book });
});


export const createBook = asyncHandler(async (req, res) => {
  const book = await Book.create(req.body);
  res.status(201).json({ success: true, data: book });
});

export const updateBook = asyncHandler(async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!book) {
    res.status(404);
    throw new Error('Book not found');
  }
  res.json({ success: true, data: book });
});


export const deleteBook = asyncHandler(async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) {
    res.status(404);
    throw new Error('Book not found');
  }
  res.json({ success: true, message: 'Book deleted', data: book });
});


export const searchBooks = asyncHandler(async (req, res) => {
  const q = (req.query.q || '').trim();
  if (!q) {
    res.status(400);
    throw new Error('Query q is required');
  }
  const safe = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const books = await Book.find({
    $or: [{ title: new RegExp(safe, 'i') }, { author: new RegExp(safe, 'i') }],
  });
  res.json({ success: true, count: books.length, data: books });
});
