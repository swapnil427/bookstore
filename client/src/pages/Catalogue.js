import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Catalogue.css';

const API_URL = 'http://localhost:5002';

const Catalogue = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', 'Fiction', 'Non-Fiction', 'Science', 'Technology', 'History', 'Biography'];

  useEffect(() => {
    fetchBooks();
  }, [category]);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const params = {};
      if (category !== 'All') params.category = category;
      if (search) params.search = search;
      
      const res = await axios.get(`${API_URL}/api/books`, { params });
      setBooks(res.data);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchBooks();
  };

  const seedBooks = async () => {
    try {
      await axios.post(`${API_URL}/api/books/seed`);
      fetchBooks();
    } catch (error) {
      console.error('Error seeding books:', error);
    }
  };

  return (
    <div className="catalogue-page">
      <div className="container">
        <div className="catalogue-header">
          <h1>Book Catalogue</h1>
          <p>Explore our collection of amazing books</p>
        </div>

        <div className="filters">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Search by title or author..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Search</button>
          </form>

          <div className="category-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`category-btn ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="loading">Loading books...</div>
        ) : books.length === 0 ? (
          <div className="no-books">
            <p>No books found. Click below to add sample books.</p>
            <button onClick={seedBooks} className="btn btn-primary">Add Sample Books</button>
          </div>
        ) : (
          <div className="books-grid">
            {books.map((book) => (
              <div key={book._id} className="book-card">
                <div className="book-image">
                  <img src={book.image || 'https://via.placeholder.com/200x300?text=Book'} alt={book.title} />
                  <span className="book-category">{book.category}</span>
                </div>
                <div className="book-info">
                  <h3>{book.title}</h3>
                  <p className="book-author">by {book.author}</p>
                  <p className="book-description">{book.description}</p>
                  <div className="book-footer">
                    <span className="book-price">₹{book.price}</span>
                    <span className="book-rating">⭐ {book.rating}</span>
                  </div>
                  <button className="btn btn-primary btn-block">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalogue;
