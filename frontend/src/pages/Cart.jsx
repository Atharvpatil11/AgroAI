import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Tag, 
  ShieldCheck, 
  Truck,
  ArrowLeft
} from 'lucide-react';
import { formatPrice } from '../utils/formatters';

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    } else {
      // Mock data for demonstration if cart is empty initially
      const mockItems = [
        { id: 1, name: "Fresh Organic Tomatoes", price: 3.50, unit: "kg", quantity: 2, image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=200", farmer: "John's Farm" },
        { id: 3, name: "Farm Fresh Eggs", price: 4.20, unit: "dozen", quantity: 1, image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=200", farmer: "Sunny Side Farms" }
      ];
      setCartItems(mockItems);
      localStorage.setItem('cart', JSON.stringify(mockItems));
    }
  }, []);

  const updateQuantity = (id, change) => {
    const updatedCart = cartItems.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(1, item.quantity + change);
        return { ...item, quantity: newQuantity };
      }
      return item;
    });
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const removeItem = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 500 ? 0 : 50.00;
  const total = subtotal + shipping - discount;

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'AGRO10') {
      setDiscount(subtotal * 0.1);
      alert('Coupon applied! 10% discount added.');
    } else {
      alert('Invalid coupon code.');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50 px-4">
        <div className="bg-white p-12 rounded-3xl shadow-xl max-w-md w-full text-center border border-gray-100 animate-in fade-in zoom-in duration-500">
          <div className="w-24 h-24 bg-agro-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="h-12 w-12 text-agro-green" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">Your cart is empty</h2>
          <p className="text-gray-500 mb-8 text-lg font-medium">Looks like you haven't added any fresh produce to your cart yet.</p>
          <Link 
            to="/products" 
            className="inline-flex items-center gap-2 bg-agro-green text-white px-8 py-4 rounded-2xl font-bold hover:bg-agro-dark transition-all shadow-lg shadow-agro-green/30 active:scale-95"
          >
            Start Shopping <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center gap-4 mb-10">
          <Link to="/products" className="p-3 bg-white rounded-xl shadow-sm border border-gray-100 text-gray-500 hover:text-agro-green transition-colors">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Shopping Cart</h1>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-start">
          
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="divide-y divide-gray-100">
                {cartItems.map((item) => (
                  <div key={item.id} className="p-6 flex flex-col sm:flex-row items-center gap-6 hover:bg-gray-50/50 transition-colors">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-100 shadow-sm">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h3>
                      <p className="text-gray-500 text-sm mb-3">Farmer: <span className="font-semibold text-agro-green">{item.farmer}</span></p>
                      <div className="flex items-center justify-center sm:justify-start gap-4">
                        <span className="text-agro-green font-black text-xl">{formatPrice(item.price)}</span>
                        <span className="text-gray-400 text-sm">/ {item.unit}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                      <div className="flex items-center bg-gray-100 rounded-xl p-1 border border-gray-200">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-1.5 hover:bg-white rounded-lg transition-all"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-1.5 hover:bg-white rounded-lg transition-all"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      
                      <div className="text-right min-w-[80px]">
                        <p className="text-lg font-black text-gray-900">{formatPrice(item.price * item.quantity)}</p>
                      </div>

                      <button 
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Info Card */}
            <div className="bg-agro-green/5 border border-agro-green/10 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-2xl shadow-sm text-agro-green">
                  <Truck className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Free Delivery</p>
                  <p className="text-sm text-gray-500">Orders over {formatPrice(500)} qualify for free shipping!</p>
                </div>
              </div>
              <Link to="/products" className="text-agro-green font-bold text-sm hover:underline">Add more items</Link>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-4 mt-10 lg:mt-0 space-y-6">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sticky top-28">
              <h2 className="text-2xl font-black text-gray-900 mb-8 tracking-tight">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Subtotal</span>
                  <span className="text-gray-900 font-bold">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-agro-green font-bold' : 'text-gray-900 font-bold'}>
                    {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-agro-green font-medium">
                    <span>Discount (10%)</span>
                    <span className="font-bold">-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total Price</span>
                  <span className="text-3xl font-black text-agro-green">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Coupon Section */}
              <div className="mb-8">
                <label className="block text-sm font-bold text-gray-700 mb-3">Coupon Code</label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input 
                      type="text" 
                      placeholder="Enter code" 
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-agro-green/50 transition-all font-medium uppercase"
                    />
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  </div>
                  <button 
                    onClick={handleApplyCoupon}
                    className="bg-gray-900 text-white px-4 py-3 rounded-xl font-bold hover:bg-gray-800 transition-all active:scale-95"
                  >
                    Apply
                  </button>
                </div>
                <p className="text-[10px] text-gray-400 mt-2 font-medium">Try code: <span className="text-agro-green font-bold uppercase tracking-widest ml-1">AGRO10</span></p>
              </div>

              <Link 
                to="/checkout"
                className="w-full bg-agro-green text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-agro-dark transition-all shadow-xl shadow-agro-green/30 active:scale-95 mb-6"
              >
                Go to Checkout <ArrowRight className="h-6 w-6" />
              </Link>

              <div className="flex items-center justify-center gap-2 text-gray-400">
                <ShieldCheck className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-widest">Secure Checkout</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
