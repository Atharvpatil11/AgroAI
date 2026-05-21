import { useState, useEffect } from 'react';
import { formatPrice } from '../utils/formatters';

export default function FarmerDashboard() {
  const [products, setProducts] = useState([]);
  
  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  // Hardcoded farmer ID for demo purposes
  const FARMER_ID = 1;

  const fetchProducts = () => {
    fetch('http://localhost:8080/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    // In a real app, we'd create a user first. For MVP, we assume user 1 exists.
    // Let's create user 1 if not exists
    fetch('http://localhost:8080/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: "John Doe", email: "john@farmer.com", role: "FARMER" })
    }).then(() => fetchProducts())
      .catch(() => fetchProducts()); // Fetch anyway
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const product = { title, description, price: parseFloat(price), category, imageUrl };

    fetch(`http://localhost:8080/api/products?farmerId=${FARMER_ID}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    })
    .then(res => res.json())
    .then(() => {
      // Reset form
      setTitle(''); setDescription(''); setPrice(''); setCategory(''); setImageUrl('');
      fetchProducts();
    })
    .catch(err => alert("Failed to add product"));
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:8080/api/products/${id}`, { method: 'DELETE' })
      .then(() => fetchProducts());
  };

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>Farmer Dashboard</h1>
        <p>Manage your produce</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem' }}>
        <div>
          <div className="form-container">
            <h2 style={{ marginBottom: '1.5rem' }}>Add New Product</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Product Title</label>
                <input required type="text" className="form-input" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Organic Tomatoes" />
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <input required type="text" className="form-input" value={category} onChange={e => setCategory(e.target.value)} placeholder="e.g. Vegetables" />
              </div>
              <div className="form-group">
                <label className="form-label">Price (₹)</label>
                <input required type="number" step="0.01" className="form-input" value={price} onChange={e => setPrice(e.target.value)} placeholder="0.00" />
              </div>
              <div className="form-group">
                <label className="form-label">Image URL</label>
                <input type="text" className="form-input" value={imageUrl} onChange={e => setImageUrl(e.target.value)} placeholder="https://..." />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea required className="form-textarea" value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe your product..."></textarea>
              </div>
              <button type="submit" className="submit-btn">Publish Product</button>
            </form>
          </div>
        </div>

        <div>
          <h2 style={{ marginBottom: '1.5rem' }}>Your Active Listings</h2>
          {products.length === 0 ? (
            <div className="empty-state">You have no active listings.</div>
          ) : (
            <div className="product-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
              {products.map(product => (
                <div className="product-card" key={product.id}>
                  <img src={product.imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800'} alt={product.title} className="product-image" style={{ height: '140px' }} />
                  <div className="product-content">
                    <h3 className="product-title" style={{ fontSize: '1.1rem' }}>{product.title}</h3>
                    <p className="product-price" style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>{formatPrice(product.price)}</p>
                    <button className="delete-btn" onClick={() => handleDelete(product.id)}>Remove</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
