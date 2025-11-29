const express = require('express');
const Book = require('../models/Book');

const router = express.Router();

// Dummy books data with images
const dummyBooks = [
  { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', description: 'A classic novel about the American Dream.', price: 299, category: 'Fiction', rating: 4.5, image: 'https://m.media-amazon.com/images/I/71FTb9X6wsL._AC_UF1000,1000_QL80_.jpg' },
  { title: 'Clean Code', author: 'Robert C. Martin', description: 'A handbook of agile software craftsmanship.', price: 599, category: 'Technology', rating: 4.8, image: 'https://m.media-amazon.com/images/I/41xShlnTZTL._SX376_BO1,204,203,200_.jpg' },
  { title: 'Sapiens', author: 'Yuval Noah Harari', description: 'A brief history of humankind.', price: 450, category: 'History', rating: 4.7, image: 'https://m.media-amazon.com/images/I/713jIoMO3UL._AC_UF1000,1000_QL80_.jpg' },
  { title: 'The Alchemist', author: 'Paulo Coelho', description: 'A magical story about following your dreams.', price: 350, category: 'Fiction', rating: 4.6, image: 'https://m.media-amazon.com/images/I/51Z0nLAfLmL.jpg' },
  { title: 'A Brief History of Time', author: 'Stephen Hawking', description: 'Exploring the nature of the universe.', price: 499, category: 'Science', rating: 4.5, image: 'https://m.media-amazon.com/images/I/A1xkFZX5k-L._AC_UF1000,1000_QL80_.jpg' },
  { title: 'Steve Jobs', author: 'Walter Isaacson', description: 'The biography of Apple co-founder.', price: 550, category: 'Biography', rating: 4.4, image: 'https://m.media-amazon.com/images/I/41tysZTeobL._SX331_BO1,204,203,200_.jpg' },
  { title: 'Atomic Habits', author: 'James Clear', description: 'Build good habits and break bad ones.', price: 399, category: 'Non-Fiction', rating: 4.9, image: 'https://m.media-amazon.com/images/I/81wgcld4wxL._AC_UF1000,1000_QL80_.jpg' },
  { title: '1984', author: 'George Orwell', description: 'A dystopian novel about totalitarianism.', price: 299, category: 'Fiction', rating: 4.7, image: 'https://m.media-amazon.com/images/I/71kxa1-0mfL._AC_UF1000,1000_QL80_.jpg' },
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', description: 'A story of racial injustice and childhood innocence.', price: 320, category: 'Fiction', rating: 4.8, image: 'https://m.media-amazon.com/images/I/71FxgtFKcQL._AC_UF1000,1000_QL80_.jpg' },
  { title: 'The Pragmatic Programmer', author: 'David Thomas', description: 'Your journey to mastery in software development.', price: 650, category: 'Technology', rating: 4.7, image: 'https://m.media-amazon.com/images/I/71f1jieYHNL._AC_UF1000,1000_QL80_.jpg' },
  { title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', description: 'How we think and make decisions.', price: 420, category: 'Non-Fiction', rating: 4.6, image: 'https://m.media-amazon.com/images/I/61fdrEuPJwL._AC_UF1000,1000_QL80_.jpg' },
  { title: 'The Origin of Species', author: 'Charles Darwin', description: 'The foundation of evolutionary biology.', price: 380, category: 'Science', rating: 4.3, image: 'https://m.media-amazon.com/images/I/71tMMGxxFEL._AC_UF1000,1000_QL80_.jpg' }
];

// Get all books
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } }
      ];
    }

    const books = await Book.find(query).sort({ createdAt: -1 });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single book
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Seed dummy books
router.post('/seed', async (req, res) => {
  try {
    await Book.deleteMany({});
    await Book.insertMany(dummyBooks);
    res.json({ message: 'Dummy books added successfully', count: dummyBooks.length });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
