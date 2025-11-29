import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const features = [
    { icon: '📖', title: 'Wide Collection', desc: 'Thousands of books across all genres' },
    { icon: '🚚', title: 'Fast Delivery', desc: 'Get your books delivered within 3-5 days' },
    { icon: '💰', title: 'Best Prices', desc: 'Competitive prices with great discounts' },
    { icon: '🔒', title: 'Secure Payment', desc: '100% secure payment gateway' }
  ];

  return (
    <div className="home">
      <section className="hero">
        <div className="container hero-content">
          <h1>Welcome to Online Book Store</h1>
          <p>Discover your next favorite book from our vast collection of titles</p>
          <div className="hero-buttons">
            <Link to="/catalogue" className="btn btn-primary">Browse Books</Link>
            <Link to="/register" className="btn btn-secondary">Join Now</Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Choose Us?</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <span className="feature-icon">{feature.icon}</span>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Start Reading Today!</h2>
          <p>Join thousands of book lovers and explore our collection</p>
          <Link to="/catalogue" className="btn btn-primary">Explore Catalogue</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
