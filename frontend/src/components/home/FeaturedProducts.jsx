import { useState, useEffect } from 'react';
import { ShoppingCart } from 'lucide-react';
import { formatPrice } from '../../utils/formatters';

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8080/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data.slice(0, 4)); // Get first 4 products
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Mock products if backend has none
  const displayProducts = products.length > 0 ? products : [
    { id: 'm1', title: 'Organic Beefsteak Tomatoes', category: 'Vegetables', price: 4.99, imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=400' },
    { id: 'm2', title: 'Fresh Strawberries', category: 'Fruits', price: 6.50, imageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&q=80&w=400' },
    { id: 'm3', title: 'Whole Wheat Grains', category: 'Grains', price: 12.00, imageUrl: 'https://images.unsplash.com/photo-1574323347407-e5ef14e135be?auto=format&fit=crop&q=80&w=400' },
    { id: 'm4', title: 'Farm Fresh Eggs', category: 'Organic', price: 5.99, imageUrl: 'https://images.unsplash.com/photo-1516467508483-a7212fe595a0?auto=format&fit=crop&q=80&w=400' }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-agro-green font-bold tracking-wider uppercase text-sm mb-2 block">Fresh Picks</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Featured Products</h2>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col">
              <div className="h-48 overflow-hidden relative">
                <img src={product.imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400'} alt={product.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-agro-green text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  {product.category}
                </div>
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-agro-green transition-colors line-clamp-2">{product.title}</h3>
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-xl font-extrabold text-agro-dark">{formatPrice(product.price)}</span>
                  <button className="bg-gray-50 hover:bg-agro-green text-gray-700 hover:text-white h-10 w-10 rounded-xl flex items-center justify-center transition-colors">
                    <ShoppingCart className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
