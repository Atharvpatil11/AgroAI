import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Leaf, MapPin, Star, ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react';
import { formatPrice } from '../utils/formatters';

const MOCK_PRODUCTS = [
  { id: 1, name: "Fresh Organic Tomatoes", price: 3.50, unit: "kg", farmer: "John's Farm", isOrganic: true, category: "Vegetables", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=600", rating: 4.8, distance: "2.5 km" },
  { id: 2, name: "Sweet Strawberries", price: 5.00, unit: "box", farmer: "Berry Valley", isOrganic: false, category: "Fruits", image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&q=80&w=600", rating: 4.5, distance: "5.1 km" },
  { id: 3, name: "Farm Fresh Eggs", price: 4.20, unit: "dozen", farmer: "Sunny Side Farms", isOrganic: true, category: "Dairy & Eggs", image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=600", rating: 4.9, distance: "1.2 km" },
  { id: 4, name: "Organic Carrots", price: 2.80, unit: "kg", farmer: "Green Acres", isOrganic: true, category: "Vegetables", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=600", rating: 4.6, distance: "3.8 km" },
  { id: 5, name: "Wildflower Honey", price: 8.50, unit: "jar", farmer: "The Beehive", isOrganic: true, category: "Pantry", image: "https://images.unsplash.com/photo-1587049352847-4d4b1a43a0d3?auto=format&fit=crop&q=80&w=600", rating: 5.0, distance: "8.4 km" },
  { id: 6, name: "Crisp Apples", price: 4.00, unit: "kg", farmer: "Orchard Hills", isOrganic: false, category: "Fruits", image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6faa6?auto=format&fit=crop&q=80&w=600", rating: 4.3, distance: "4.0 km" },
  { id: 7, name: "Fresh Spinach", price: 3.00, unit: "bunch", farmer: "John's Farm", isOrganic: true, category: "Vegetables", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=600", rating: 4.7, distance: "2.5 km" },
  { id: 8, name: "Whole Wheat Bread", price: 5.50, unit: "loaf", farmer: "Village Bakery", isOrganic: false, category: "Bakery", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600", rating: 4.8, distance: "1.5 km" },
  { id: 9, name: "Organic Potatoes", price: 2.50, unit: "kg", farmer: "Green Acres", isOrganic: true, category: "Vegetables", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=600", rating: 4.5, distance: "3.8 km" },
  { id: 10, name: "Raw Milk", price: 3.50, unit: "liter", farmer: "Sunny Side Farms", isOrganic: true, category: "Dairy & Eggs", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=600", rating: 4.9, distance: "1.2 km" },
];

const CATEGORIES = ["All", "Vegetables", "Fruits", "Dairy & Eggs", "Pantry", "Bakery", "Meat"];

export default function Products() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState(1000);
  const [isOrganic, setIsOrganic] = useState(false);
  const [isNearby, setIsNearby] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const itemsPerPage = 6;

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            product.farmer.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesPrice = product.price <= priceRange;
      const matchesOrganic = isOrganic ? product.isOrganic : true;
      const matchesNearby = isNearby ? parseFloat(product.distance) <= 3.0 : true; // less than 3km is "nearby"

      return matchesSearch && matchesCategory && matchesPrice && matchesOrganic && matchesNearby;
    });
  }, [searchTerm, selectedCategory, priceRange, isOrganic, isNearby]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  
  const currentProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage]);

  // Reset to first page when filters change
  useMemo(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, priceRange, isOrganic, isNearby]);

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Fresh Products</h1>
            <p className="text-gray-500 mt-1">Discover fresh, local produce straight from the farm.</p>
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-80">
              <input
                type="text"
                placeholder="Search products or farmers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-agro-green/50 focus:border-agro-green transition-all"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            </div>
            <button 
              className="md:hidden p-2.5 rounded-xl border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
            >
              <Filter className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className={`lg:w-1/4 lg:block ${isMobileFiltersOpen ? 'block' : 'hidden'}`}>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-28">
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Filter className="h-5 w-5 text-agro-green" /> Filters
              </h2>

              {/* Category Filter */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-700 mb-3">Category</h3>
                <div className="space-y-2">
                  {CATEGORIES.map(category => (
                    <label key={category} className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative flex items-center justify-center">
                        <input 
                          type="radio" 
                          name="category"
                          className="peer sr-only"
                          checked={selectedCategory === category}
                          onChange={() => setSelectedCategory(category)}
                        />
                        <div className="w-5 h-5 rounded-full border-2 border-gray-300 peer-checked:border-agro-green peer-checked:bg-agro-green transition-all flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                        </div>
                      </div>
                      <span className={`text-sm ${selectedCategory === category ? 'text-gray-900 font-medium' : 'text-gray-600 group-hover:text-gray-900'} transition-colors`}>
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold text-gray-700">Max Price</h3>
                  <span className="text-sm font-bold text-agro-green">{formatPrice(priceRange)}</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="2000" 
                  step="10"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-agro-green"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-2">
                  <span>{formatPrice(10)}</span>
                  <span>{formatPrice(2000)}</span>
                </div>
              </div>

              {/* Toggle Filters */}
              <div className="space-y-4">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative flex items-center justify-center">
                    <input 
                      type="checkbox"
                      className="peer sr-only"
                      checked={isOrganic}
                      onChange={() => setIsOrganic(!isOrganic)}
                    />
                    <div className="w-5 h-5 rounded border-2 border-gray-300 peer-checked:border-agro-green peer-checked:bg-agro-green transition-all flex items-center justify-center">
                      <Leaf className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">Organic Only</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative flex items-center justify-center">
                    <input 
                      type="checkbox"
                      className="peer sr-only"
                      checked={isNearby}
                      onChange={() => setIsNearby(!isNearby)}
                    />
                    <div className="w-5 h-5 rounded border-2 border-gray-300 peer-checked:border-agro-green peer-checked:bg-agro-green transition-all flex items-center justify-center">
                      <MapPin className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">Nearby Products (&lt; 3km)</span>
                </label>
              </div>

            </div>
          </aside>

          {/* Product Grid */}
          <main className="lg:w-3/4">
            
            <div className="mb-6 flex justify-between items-center">
              <p className="text-gray-500 text-sm">Showing {filteredProducts.length} results</p>
              
              {/* Optional: Sort dropdown could go here */}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500">Try adjusting your filters or search term to find what you're looking for.</p>
                <button 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('All');
                    setPriceRange(1000);
                    setIsOrganic(false);
                    setIsNearby(false);
                  }}
                  className="mt-6 px-6 py-2 bg-agro-green/10 text-agro-green font-semibold rounded-xl hover:bg-agro-green hover:text-white transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {currentProducts.map(product => (
                    <div key={product.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                      <Link to={`/product/${product.id}`}>
                        <div className="relative h-48 overflow-hidden">
                          <img 
                            src={product.image} 
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-3 left-3 flex flex-col gap-2">
                            {product.isOrganic && (
                              <span className="bg-white/90 backdrop-blur-sm text-agro-green text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                                <Leaf className="w-3 h-3" /> Organic
                              </span>
                            )}
                          </div>
                          <div className="absolute bottom-3 left-3">
                             <span className="bg-gray-900/80 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-md flex items-center gap-1">
                              <MapPin className="w-3 h-3" /> {product.distance}
                            </span>
                          </div>
                        </div>
                      </Link>
                      
                      <div className="p-5">
                        <Link to={`/product/${product.id}`}>
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-agro-green transition-colors">{product.name}</h3>
                            <div className="flex items-center gap-1 bg-yellow-50 px-1.5 py-0.5 rounded text-sm font-semibold text-yellow-700">
                              <Star className="w-3.5 h-3.5 fill-current" /> {product.rating}
                            </div>
                          </div>
                          
                          <p className="text-gray-500 text-sm mb-4">{product.farmer}</p>
                        </Link>
                        
                        <div className="flex items-center justify-between mt-auto">
                          <div>
                            <span className="text-xl font-extrabold text-gray-900">{formatPrice(product.price)}</span>
                            <span className="text-gray-500 text-sm"> / {product.unit}</span>
                          </div>
                          
                          <button className="bg-gray-50 hover:bg-agro-green text-gray-900 hover:text-white p-2.5 rounded-xl transition-colors group/btn">
                            <ShoppingCart className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2 mt-12">
                    <button 
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    
                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i + 1}
                        onClick={() => setCurrentPage(i + 1)}
                        className={`w-10 h-10 rounded-lg font-semibold transition-colors ${currentPage === i + 1 ? 'bg-agro-green text-white shadow-md shadow-agro-green/30' : 'border border-gray-200 text-gray-700 hover:bg-gray-50'}`}
                      >
                        {i + 1}
                      </button>
                    ))}
                    
                    <button 
                      onClick={() => setCurrentPage(p => Math.max(1, Math.min(totalPages, p + 1)))}
                      disabled={currentPage === totalPages}
                      className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </>
            )}
            
          </main>
        </div>
      </div>
    </div>
  );
}
