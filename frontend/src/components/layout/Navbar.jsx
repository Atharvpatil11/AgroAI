import { Link } from 'react-router-dom';
import { Sprout, ShoppingCart, User } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <Sprout className="h-8 w-8 text-agro-green group-hover:scale-110 transition-transform" />
              <span className="font-extrabold text-2xl text-agro-green tracking-tight">Agro<span className="text-agro-accent">AIS</span></span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-agro-green font-semibold transition-colors">Home</Link>
            <Link to="/products" className="text-gray-600 hover:text-agro-green font-medium transition-colors">Products</Link>
            <Link to="/farmers" className="text-gray-600 hover:text-agro-green font-medium transition-colors">Farmers</Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-500 hover:text-agro-green p-2 relative">
              <ShoppingCart className="h-6 w-6" />
              <span className="absolute top-0 right-0 h-4 w-4 bg-agro-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">0</span>
            </button>
            <Link to="/login" className="text-gray-700 font-semibold hover:text-agro-green transition-colors px-4 py-2">Login</Link>
            <Link to="/register" className="bg-agro-green hover:bg-agro-dark text-white px-5 py-2.5 rounded-xl font-semibold transition-colors shadow-md shadow-agro-green/20 flex items-center gap-2">
              <User className="h-4 w-4" />
              Register
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
