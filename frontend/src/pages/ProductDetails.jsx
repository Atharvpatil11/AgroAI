import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Star, 
  ShoppingCart, 
  Zap, 
  Leaf, 
  MapPin, 
  ChevronRight, 
  Minus, 
  Plus, 
  Share2, 
  Heart,
  ShieldCheck,
  Truck,
  ArrowLeft
} from 'lucide-react';
import { formatPrice } from '../utils/formatters';

const MOCK_PRODUCT = {
  id: 1,
  name: "Fresh Organic Tomatoes",
  price: 3.50,
  unit: "kg",
  description: "These sun-ripened organic tomatoes are grown without any synthetic pesticides or fertilizers. They are picked at the peak of ripeness to ensure maximum flavor and nutrition. Perfect for salads, sauces, or just eating fresh.",
  images: [
    "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&q=80&w=1200"
  ],
  category: "Vegetables",
  isOrganic: true,
  rating: 4.8,
  reviewCount: 124,
  stock: 45,
  farmer: {
    name: "Farmer John Doe",
    location: "Green Valley Farm, California",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    joinDate: "Joined March 2023",
    rating: 4.9
  },
  reviews: [
    { id: 1, user: "Sarah M.", rating: 5, comment: "Absolutely delicious! Best tomatoes I've had in years.", date: "2 days ago" },
    { id: 2, user: "Michael R.", rating: 4, comment: "Very fresh and arrived on time. Will buy again.", date: "1 week ago" }
  ]
};

const SIMILAR_PRODUCTS = [
  { id: 4, name: "Organic Carrots", price: 2.80, unit: "kg", farmer: "Green Acres", isOrganic: true, image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=600" },
  { id: 7, name: "Fresh Spinach", price: 3.00, unit: "bunch", farmer: "John's Farm", isOrganic: true, image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=600" },
  { id: 9, name: "Organic Potatoes", price: 2.50, unit: "kg", farmer: "Green Acres", isOrganic: true, image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=600" }
];

export default function ProductDetails() {
  const { id } = useParams();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  const handleQuantityChange = (type) => {
    if (type === 'inc') setQuantity(prev => prev + 1);
    if (type === 'dec' && quantity > 1) setQuantity(prev => prev - 1);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-gray-50 border-b border-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center text-sm font-medium text-gray-500">
            <Link to="/" className="hover:text-agro-green">Home</Link>
            <ChevronRight className="h-4 w-4 mx-2" />
            <Link to="/products" className="hover:text-agro-green">Products</Link>
            <ChevronRight className="h-4 w-4 mx-2" />
            <span className="text-gray-900 truncate">{MOCK_PRODUCT.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 items-start">
          
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-gray-100 border border-gray-100">
              <img 
                src={MOCK_PRODUCT.images[activeImage]} 
                alt={MOCK_PRODUCT.name}
                className="w-full h-full object-cover"
              />
              {MOCK_PRODUCT.isOrganic && (
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm flex items-center gap-2 border border-agro-green/20">
                  <Leaf className="h-5 w-5 text-agro-green" />
                  <span className="text-agro-green font-bold text-sm tracking-wide">ORGANIC</span>
                </div>
              )}
              <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-sm hover:text-red-500 transition-colors border border-gray-100">
                <Heart className="h-6 w-6" />
              </button>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              {MOCK_PRODUCT.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-agro-green shadow-md scale-95' : 'border-transparent hover:border-gray-200'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="mt-10 lg:mt-0 space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-agro-green/10 text-agro-green px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {MOCK_PRODUCT.category}
                </span>
                <div className="flex items-center gap-1 text-sm font-bold text-gray-900 ml-2">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  {MOCK_PRODUCT.rating}
                  <span className="text-gray-400 font-normal ml-1">({MOCK_PRODUCT.reviewCount} reviews)</span>
                </div>
              </div>
              <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight leading-tight mb-4">
                {MOCK_PRODUCT.name}
              </h1>
              <div className="flex items-baseline gap-4 mb-6">
                <span className="text-5xl font-black text-agro-green">{formatPrice(MOCK_PRODUCT.price)}</span>
                <span className="text-gray-500 text-xl font-medium">/ {MOCK_PRODUCT.unit}</span>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {MOCK_PRODUCT.description}
              </p>
            </div>

            {/* Farmer Info */}
            <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100">
              <div className="flex items-center gap-4">
                <img 
                  src={MOCK_PRODUCT.farmer.image} 
                  alt={MOCK_PRODUCT.farmer.name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-sm"
                />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-gray-900 text-lg">{MOCK_PRODUCT.farmer.name}</h3>
                    <div className="flex items-center gap-1 text-sm font-bold text-agro-green">
                      <ShieldCheck className="h-4 w-4" /> Verified
                    </div>
                  </div>
                  <div className="flex items-center text-gray-500 text-sm mt-1 gap-1">
                    <MapPin className="h-4 w-4" /> {MOCK_PRODUCT.farmer.location}
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center text-sm">
                <span className="text-gray-500">{MOCK_PRODUCT.farmer.joinDate}</span>
                <Link to="/farmers" className="font-bold text-agro-green hover:underline flex items-center gap-1">
                  Visit Farm Profile <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="flex items-center bg-gray-100 rounded-2xl p-1 w-32 justify-between border border-gray-200">
                  <button 
                    onClick={() => handleQuantityChange('dec')}
                    className="p-2 hover:bg-white rounded-xl transition-all disabled:opacity-50"
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-5 w-5" />
                  </button>
                  <span className="font-bold text-lg">{quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange('inc')}
                    className="p-2 hover:bg-white rounded-xl transition-all"
                  >
                    <Plus className="h-5 w-5" />
                  </button>
                </div>
                <div className="text-sm font-medium text-gray-500">
                  <span className="text-agro-green font-bold">{MOCK_PRODUCT.stock} units</span> left in stock
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 bg-gray-900 text-white py-4 px-8 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-all shadow-lg shadow-gray-200 active:scale-95">
                  <ShoppingCart className="h-6 w-6" /> Add to Cart
                </button>
                <button className="flex-1 bg-agro-green text-white py-4 px-8 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-agro-dark transition-all shadow-lg shadow-agro-green/30 active:scale-95">
                  <Zap className="h-6 w-6 fill-current" /> Buy Now
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Truck className="h-5 w-5 text-agro-green" />
                </div>
                <span className="text-sm font-bold text-gray-700">Fast Local Delivery</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <ShieldCheck className="h-5 w-5 text-blue-600" />
                </div>
                <span className="text-sm font-bold text-gray-700">Quality Guaranteed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-20">
          <div className="flex border-b border-gray-200 gap-8">
            {['description', 'reviews', 'shipping'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-lg font-bold capitalize transition-all relative ${activeTab === tab ? 'text-agro-green' : 'text-gray-400 hover:text-gray-600'}`}
              >
                {tab}
                {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-1 bg-agro-green rounded-full"></div>}
              </button>
            ))}
          </div>
          
          <div className="py-8">
            {activeTab === 'description' && (
              <div className="prose max-w-none text-gray-600 text-lg leading-relaxed">
                <p>{MOCK_PRODUCT.description}</p>
                <ul className="mt-6 space-y-2">
                  <li className="flex items-center gap-2 font-medium"><div className="w-1.5 h-1.5 bg-agro-green rounded-full"></div> 100% Organic certified</li>
                  <li className="flex items-center gap-2 font-medium"><div className="w-1.5 h-1.5 bg-agro-green rounded-full"></div> Pesticide-free farming</li>
                  <li className="flex items-center gap-2 font-medium"><div className="w-1.5 h-1.5 bg-agro-green rounded-full"></div> Sustainably sourced packaging</li>
                </ul>
              </div>
            )}
            
            {activeTab === 'reviews' && (
              <div className="space-y-8">
                {MOCK_PRODUCT.reviews.map(review => (
                  <div key={review.id} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-bold text-gray-900">{review.user}</h4>
                        <div className="flex gap-0.5 mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-gray-400">{review.date}</span>
                    </div>
                    <p className="text-gray-600 italic">"{review.comment}"</p>
                  </div>
                ))}
                <button className="text-agro-green font-bold hover:underline">View all {MOCK_PRODUCT.reviewCount} reviews</button>
              </div>
            )}
          </div>
        </div>

        {/* Similar Products */}
        <div className="mt-20">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">Similar Products</h2>
            <Link to="/products" className="text-agro-green font-bold flex items-center gap-1 hover:underline">
              View All <ChevronRight className="h-5 w-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SIMILAR_PRODUCTS.map(product => (
              <div key={product.id} className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-square overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {product.isOrganic && (
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1 border border-agro-green/20">
                      <Leaf className="h-3.5 w-3.5 text-agro-green" />
                      <span className="text-agro-green font-bold text-xs uppercase">Organic</span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl text-gray-900 mb-1">{product.name}</h3>
                  <p className="text-gray-500 text-sm mb-4">{product.farmer}</p>
                  <div className="flex justify-between items-center">
                    <div className="text-2xl font-black text-agro-green">{formatPrice(product.price)}</div>
                    <button className="bg-gray-100 hover:bg-agro-green hover:text-white p-3 rounded-2xl transition-all active:scale-90">
                      <ShoppingCart className="h-6 w-6" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
