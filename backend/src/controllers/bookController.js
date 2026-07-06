import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// GET all books (Public)
export const getAllBooks = async (req, res) => {
  try {
    const books = await prisma.book.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET book by ID (Public)
export const getBookById = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await prisma.book.findUnique({
      where: { id: parseInt(id) }
    });

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET search books (Public)
export const searchBooks = async (req, res) => {
  try {
    const { keyword } = req.query;

    if (!keyword) {
      return res.status(400).json({ error: 'Keyword is required' });
    }

    const books = await prisma.book.findMany({
      where: {
        OR: [
          { title: { contains: keyword, mode: 'insensitive' } },
          { author: { contains: keyword, mode: 'insensitive' } },
          { category: { contains: keyword, mode: 'insensitive' } }
        ]
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST create book (Admin only - JWT required)
export const createBook = async (req, res) => {
  try {
    const { title, author, category, publisher, publishedYear, stock, status } = req.body;

    // Validasi
    if (!title || !author || !category || !publisher || !publishedYear) {
      return res.status(400).json({ 
        error: 'Title, author, category, publisher, and publishedYear are required' 
      });
    }

    const book = await prisma.book.create({
      data: {
        title: title.trim(),
        author: author.trim(),
        category: category.trim(),
        publisher: publisher.trim(),
        publishedYear: parseInt(publishedYear),
        stock: stock ? parseInt(stock) : 0,
        status: status || 'available'
      }
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PUT update book (Admin only - JWT required)
export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, category, publisher, publishedYear, stock, status } = req.body;

    // Cek apakah buku ada
    const existingBook = await prisma.book.findUnique({
      where: { id: parseInt(id) }
    });

    if (!existingBook) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const updatedBook = await prisma.book.update({
      where: { id: parseInt(id) },
      data: {
        title: title ? title.trim() : existingBook.title,
        author: author ? author.trim() : existingBook.author,
        category: category ? category.trim() : existingBook.category,
        publisher: publisher ? publisher.trim() : existingBook.publisher,
        publishedYear: publishedYear ? parseInt(publishedYear) : existingBook.publishedYear,
        stock: stock !== undefined ? parseInt(stock) : existingBook.stock,
        status: status || existingBook.status
      }
    });

    res.json(updatedBook);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE book (Admin only - JWT required)
export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    const existingBook = await prisma.book.findUnique({
      where: { id: parseInt(id) }
    });

    if (!existingBook) {
      return res.status(404).json({ error: 'Book not found' });
    }

    await prisma.book.delete({
      where: { id: parseInt(id) }
    });

    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};