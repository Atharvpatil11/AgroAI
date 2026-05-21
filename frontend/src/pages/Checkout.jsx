import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { 
  CreditCard, 
  MapPin, 
  ChevronRight, 
  ShieldCheck, 
  Truck, 
  ArrowLeft,
  CheckCircle2,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { formatPrice } from '../utils/formatters';

export default function Checkout() {
  const [cartItems, setCartItems] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    } else {
      navigate('/cart');
    }
  }, [navigate]);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 500 ? 0 : 50.00;
  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;

  const onSubmit = async (data) => {
    setIsProcessing(true);
    
    // Simulate payment processing / API call
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      localStorage.removeItem('cart'); // Clear cart on success
    }, 2500);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white p-12 rounded-3xl shadow-xl max-w-md w-full text-center border border-gray-100 animate-in fade-in zoom-in duration-500">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-12 w-12 text-agro-green" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">Order Placed!</h2>
          <p className="text-gray-500 mb-8 text-lg">Thank you for supporting local farmers. Your fresh produce will be on its way soon.</p>
          <div className="space-y-4">
            <Link 
              to="/products" 
              className="w-full inline-flex items-center justify-center gap-2 bg-agro-green text-white px-8 py-4 rounded-2xl font-bold hover:bg-agro-dark transition-all shadow-lg shadow-agro-green/30"
            >
              Continue Shopping
            </Link>
            <Link 
              to="/profile" 
              className="w-full inline-flex items-center justify-center text-gray-500 font-bold hover:text-agro-green transition-colors"
            >
              View Order Status
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center gap-4 mb-10">
          <Link to="/cart" className="p-3 bg-white rounded-xl shadow-sm border border-gray-100 text-gray-500 hover:text-agro-green transition-colors">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Checkout</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="lg:grid lg:grid-cols-12 lg:gap-12 items-start">
          
          {/* Left Column: Form Sections */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Delivery Address */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-black text-gray-900 mb-8 flex items-center gap-3">
                <div className="bg-agro-green/10 p-2 rounded-xl">
                  <MapPin className="h-6 w-6 text-agro-green" />
                </div>
                Delivery Address
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Street Address</label>
                  <input 
                    type="text" 
                    {...register("address", { required: "Address is required" })}
                    placeholder="123 Farm Road"
                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-agro-green/50 outline-none transition-all"
                  />
                  {errors.address && <p className="mt-1 text-xs text-red-500">{errors.address.message}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">City</label>
                  <input 
                    type="text" 
                    {...register("city", { required: "City is required" })}
                    placeholder="Agro City"
                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-agro-green/50 outline-none transition-all"
                  />
                  {errors.city && <p className="mt-1 text-xs text-red-500">{errors.city.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Pincode / ZIP</label>
                  <input 
                    type="text" 
                    {...register("zip", { required: "Pincode is required" })}
                    placeholder="123456"
                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-agro-green/50 outline-none transition-all"
                  />
                  {errors.zip && <p className="mt-1 text-xs text-red-500">{errors.zip.message}</p>}
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-black text-gray-900 mb-8 flex items-center gap-3">
                <div className="bg-agro-green/10 p-2 rounded-xl">
                  <CreditCard className="h-6 w-6 text-agro-green" />
                </div>
                Payment Method
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className={`cursor-pointer border-2 rounded-2xl p-6 flex items-center gap-4 transition-all ${paymentMethod === 'razorpay' ? 'border-agro-green bg-green-50 shadow-md shadow-agro-green/10' : 'border-gray-100 hover:border-gray-200'}`}>
                  <input type="radio" className="sr-only" checked={paymentMethod === 'razorpay'} onChange={() => setPaymentMethod('razorpay')} />
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'razorpay' ? 'border-agro-green bg-agro-green' : 'border-gray-300'}`}>
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900">Razorpay</p>
                    <p className="text-xs text-gray-500">Pay securely with UPI, Cards, Netbanking</p>
                  </div>
                  <img src="https://razorpay.com/favicon.png" alt="Razorpay" className="w-6 h-6" />
                </label>

                <label className={`cursor-pointer border-2 rounded-2xl p-6 flex items-center gap-4 transition-all ${paymentMethod === 'cod' ? 'border-agro-green bg-green-50 shadow-md shadow-agro-green/10' : 'border-gray-100 hover:border-gray-200'}`}>
                  <input type="radio" className="sr-only" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'cod' ? 'border-agro-green bg-agro-green' : 'border-gray-300'}`}>
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900">Cash on Delivery</p>
                    <p className="text-xs text-gray-500">Pay when you receive your produce</p>
                  </div>
                </label>
              </div>
            </div>

          </div>

          {/* Right Column: Summary */}
          <div className="lg:col-span-4 mt-10 lg:mt-0">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sticky top-28">
              <h2 className="text-2xl font-black text-gray-900 mb-8 tracking-tight">Order Summary</h2>
              
              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {cartItems.map(item => (
                  <div key={item.id} className="flex items-center gap-4 text-sm">
                    <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden border border-gray-100 flex-shrink-0">
                      <img src={item.image} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-900 truncate">{item.name}</p>
                      <p className="text-gray-500 font-medium">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-black text-gray-900">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 py-6 border-t border-gray-100">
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
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Tax (5%)</span>
                  <span className="text-gray-900 font-bold">{formatPrice(tax)}</span>
                </div>
                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total Price</span>
                  <span className="text-3xl font-black text-agro-green">{formatPrice(total)}</span>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isProcessing}
                className="w-full bg-agro-green text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-agro-dark transition-all shadow-xl shadow-agro-green/30 active:scale-95 disabled:opacity-70"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="h-6 w-6 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    Place Order <ChevronRight className="h-6 w-6" />
                  </>
                )}
              </button>

              <div className="mt-8 flex flex-col gap-4">
                <div className="flex items-center gap-3 text-xs font-bold text-gray-400 uppercase tracking-widest justify-center">
                  <ShieldCheck className="h-4 w-4" /> Secure Payment
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-gray-400 uppercase tracking-widest justify-center">
                  <Truck className="h-4 w-4" /> Freshness Guaranteed
                </div>
              </div>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
}
