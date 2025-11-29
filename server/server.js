const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const bookRoutes = require('./routes/books');
const Book = require('./models/Book');

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true
}));
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/bookstore')
  .then(async () => {
    console.log('MongoDB Connected');
    // Force reseed books with images
    console.log('Reseeding books with images...');
    await Book.deleteMany({});
    const dummyBooks = [
      { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', description: 'A classic novel about the American Dream.', price: 299, category: 'Fiction', rating: 4.5, image: 'https://covers.openlibrary.org/b/id/7222246-L.jpg' },
      { title: 'Clean Code', author: 'Robert C. Martin', description: 'A handbook of agile software craftsmanship.', price: 599, category: 'Technology', rating: 4.8, image: 'https://covers.openlibrary.org/b/id/8091016-L.jpg' },
      { title: 'Sapiens', author: 'Yuval Noah Harari', description: 'A brief history of humankind.', price: 450, category: 'History', rating: 4.7, image: 'https://covers.openlibrary.org/b/id/8406786-L.jpg' },
      { title: 'The Alchemist', author: 'Paulo Coelho', description: 'A magical story about following your dreams.', price: 350, category: 'Fiction', rating: 4.6, image: 'https://covers.openlibrary.org/b/id/8769647-L.jpg' },
      { title: 'A Brief History of Time', author: 'Stephen Hawking', description: 'Exploring the nature of the universe.', price: 499, category: 'Science', rating: 4.5, image: 'https://covers.openlibrary.org/b/id/8113587-L.jpg' },
      { title: 'Steve Jobs', author: 'Walter Isaacson', description: 'The biography of Apple co-founder.', price: 550, category: 'Biography', rating: 4.4, image: 'https://covers.openlibrary.org/b/id/7327735-L.jpg' },
      { title: 'Atomic Habits', author: 'James Clear', description: 'Build good habits and break bad ones.', price: 399, category: 'Non-Fiction', rating: 4.9, image: 'https://covers.openlibrary.org/b/id/10958382-L.jpg' },
      { title: '1984', author: 'George Orwell', description: 'A dystopian novel about totalitarianism.', price: 299, category: 'Fiction', rating: 4.7, image: 'https://covers.openlibrary.org/b/id/9269962-L.jpg' }
    ];
    await Book.insertMany(dummyBooks);
    console.log('Books seeded with images!');
  })
  .catch(err => console.log('MongoDB Connection Error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);

// Home route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Online Book Store API' });
});

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
