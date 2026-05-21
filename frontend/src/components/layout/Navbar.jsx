import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Sprout, ShoppingCart, User, LogOut, ChevronDown, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showDropdown]);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Farmers', path: '/farmers' },
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <Sprout className="h-8 w-8 text-agro-green group-hover:scale-110 transition-transform" />
              <span className="font-extrabold text-2xl text-agro-green tracking-tight">Agro<span className="text-agro-accent">AIS</span></span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`transition-colors font-medium ${location.pathname === link.path ? 'text-agro-green font-bold' : 'text-gray-600 hover:text-agro-green'}`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/cart" className="text-gray-500 hover:text-agro-green p-2 relative group">
              <ShoppingCart className="h-6 w-6 group-hover:scale-110 transition-transform" />
              <span className="absolute top-0 right-0 h-4 w-4 bg-agro-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                {user ? (JSON.parse(localStorage.getItem('cart') || '[]').length) : 0}
              </span>
            </Link>
            
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-2 bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-xl transition-all border border-gray-100"
                >
                  <div className="w-8 h-8 bg-agro-green/10 rounded-full flex items-center justify-center">
                    <User className="h-4 w-4 text-agro-green" />
                  </div>
                  <span className="font-semibold text-gray-700 max-w-[100px] truncate">{user.name || user.email}</span>
                  <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
                </button>
                
                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                    <Link 
                      to="/profile" 
                      onClick={() => setShowDropdown(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <User className="h-4 w-4" /> My Profile
                    </Link>
                    {user.role === 'FARMER' && (
                      <Link to="/dashboard/farmer" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                        <LayoutDashboard className="h-4 w-4" /> Farmer Dashboard
                      </Link>
                    )}
                    {user.role === 'ADMIN' && (
                      <Link to="/dashboard/admin" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                        <ShieldAlert className="h-4 w-4" /> Admin Panel
                      </Link>
                    )}
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="h-4 w-4" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="text-gray-700 font-semibold hover:text-agro-green transition-colors px-4 py-2">Login</Link>
                <Link to="/register" className="bg-agro-green hover:bg-agro-dark text-white px-5 py-2.5 rounded-xl font-semibold transition-colors shadow-md shadow-agro-green/20">
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/cart" className="text-gray-500 p-2 relative">
              <ShoppingCart className="h-6 w-6" />
              <span className="absolute top-0 right-0 h-4 w-4 bg-agro-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                {user ? (JSON.parse(localStorage.getItem('cart') || '[]').length) : 0}
              </span>
            </Link>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-600"
            >
              {isMobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="block px-4 py-3 text-lg font-bold text-gray-700 hover:bg-gray-50 rounded-xl"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-gray-100">
              {user ? (
                <>
                  <Link to="/profile" className="flex items-center gap-3 px-4 py-3 text-lg font-bold text-gray-700">
                    <User className="h-5 w-5 text-agro-green" /> My Profile
                  </Link>
                  {user.role === 'FARMER' && (
                    <Link to="/dashboard/farmer" className="flex items-center gap-3 px-4 py-3 text-lg font-bold text-gray-700">
                      <LayoutDashboard className="h-5 w-5 text-agro-green" /> Farmer Dashboard
                    </Link>
                  )}
                  {user.role === 'ADMIN' && (
                    <Link to="/dashboard/admin" className="flex items-center gap-3 px-4 py-3 text-lg font-bold text-gray-700">
                      <ShieldAlert className="h-5 w-5 text-agro-accent" /> Admin Panel
                    </Link>
                  )}
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 text-lg font-bold text-red-600"
                  >
                    <LogOut className="h-5 w-5" /> Logout
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-4 px-4 pt-2">
                  <Link to="/login" className="flex items-center justify-center py-3 rounded-xl font-bold text-gray-700 border border-gray-200">
                    Login
                  </Link>
                  <Link to="/register" className="flex items-center justify-center py-3 rounded-xl font-bold bg-agro-green text-white">
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

function LayoutDashboard(props) {
  return (
    <svg 
      {...props} 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <rect width="7" height="9" x="3" y="3" rx="1"/>
      <rect width="7" height="5" x="14" y="3" rx="1"/>
      <rect width="7" height="9" x="14" y="12" rx="1"/>
      <rect width="7" height="5" x="3" y="16" rx="1"/>
    </svg>
  );
}

function ShieldAlert(props) {
  return (
    <svg 
      {...props} 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
      <path d="M12 8v4"/>
      <path d="M12 16h.01"/>
    </svg>
  );
}
