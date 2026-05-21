import { useState, useEffect } from 'react';
import { formatPrice } from '../utils/formatters';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8080/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch products", err);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <section className="hero">
        <h1>Fresh from Farm to You</h1>
        <p>Support local farmers and buy fresh, organic produce directly from the source with AgroAI.</p>
      </section>

      <div className="container">
        <h2 style={{ marginBottom: '2rem', fontSize: '2rem' }}>Latest Products</h2>
        
        {loading ? (
          <p>Loading fresh products...</p>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <h3>No products available right now.</h3>
            <p>Check back later for fresh produce!</p>
          </div>
        ) : (
          <div className="product-grid">
            {products.map(product => (
              <div className="product-card" key={product.id}>
                <img 
                  src={product.imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800'} 
                  alt={product.title} 
                  className="product-image"
                />
                <div className="product-content">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-desc">{product.description}</p>
                  <div className="product-footer">
                    <span className="product-price">{formatPrice(product.price)}</span>
                    <button className="buy-btn">Buy Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
