import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  BarChart3, 
  Settings, 
  Bell, 
  Plus, 
  Trash2, 
  TrendingUp, 
  Users, 
  Star,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  MoreVertical,
  Search,
  Menu,
  X,
  User,
  ShieldCheck,
  Home as FarmIcon,
  CreditCard,
  Truck,
  MessageSquare,
  CloudSun,
  Lightbulb,
  Lock,
  Phone
} from 'lucide-react';
import { formatPrice } from '../utils/formatters';

export default function FarmerDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [farmerInfo, setFarmerInfo] = useState({
    personal: {
      fullName: "John Doe",
      mobile: "+91 98765 43210",
      email: "john.doe@farm.com",
      gender: "Male",
      dob: "1985-06-15",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
      role: "FARMER"
    },
    verification: {
      aadhaar: "**** **** 1234",
      pan: "ABCDE1234F",
      certificates: ["Farmer ID", "Organic Certification"],
      govStatus: "Verified",
      otpVerified: true,
      adminApproval: "Approved"
    },
    farm: {
      name: "Green Valley Organic Farm",
      address: "123 Farm Road, Near Village Lake",
      location: "Pune, Maharashtra, India",
      coords: { lat: "18.5204", lng: "73.8567" },
      area: "5 Acres",
      type: "Organic",
      soil: "Black Soil",
      irrigation: "Drip Irrigation"
    },
    payment: {
      bankName: "State Bank of India",
      holderName: "John Doe",
      accountNo: "********5678",
      ifsc: "SBIN0001234",
      upiId: "johndoe@okaxis",
      status: "Verified"
    },
    logistics: {
      radius: "50 km",
      pickup: "Main Farm Gate",
      availability: "Daily (8 AM - 6 PM)",
      transport: "Available",
      vehicle: "Mahindra Bolero Pickup",
      deliveryTime: "2-4 Hours"
    },
    trust: {
      score: "98/100",
      rating: 4.9,
      reviews: 156,
      totalOrders: 452,
      successDeliveries: 445,
      cancelRate: "1.5%",
      complaints: 2
    },
    analytics: {
      totalRevenue: 124500,
      monthlyEarnings: 15200,
      bestSelling: "Organic Tomatoes",
      customerGrowth: "+12%",
      repeatCustomers: "35%",
    },
    security: {
      authType: "JWT",
      encrypted: true,
      loginHistory: ["Oct 24, 10:20 AM", "Oct 23, 09:15 AM"],
      status: "Active"
    }
  });

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      setProducts([
        { id: 1, title: 'Organic Tomatoes', category: 'Vegetables', price: 3.50, stock: 45, status: 'Active' },
        { id: 2, title: 'Fresh Spinach', category: 'Greens', price: 2.80, stock: 12, status: 'Low Stock' },
        { id: 3, title: 'Wildflower Honey', category: 'Pantry', price: 12.00, stock: 0, status: 'Out of Stock' },
      ]);
      setIsLoading(false);
    }, 1000);
  }, []);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'My Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'profile', label: 'Personal Info', icon: User },
    { id: 'verification', label: 'KYC & Verification', icon: ShieldCheck },
    { id: 'farm', label: 'Farm Details', icon: FarmIcon },
    { id: 'payment', label: 'Payments', icon: CreditCard },
    { id: 'logistics', label: 'Logistics', icon: Truck },
    { id: 'smart-features', label: 'Smart Features', icon: Lightbulb },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Security', icon: Lock },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50 overflow-x-hidden">
      
      {/* Sidebar Overlay for Mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-100 z-50 lg:sticky lg:h-screen lg:flex flex-col transition-transform duration-300 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-8 flex-1">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-2">
              <div className="bg-agro-green p-1.5 rounded-lg text-white font-black text-xl tracking-tighter">A</div>
              <span className="font-black text-xl text-gray-900 tracking-tight">Farmer<span className="text-agro-green">Hub</span></span>
            </div>
            <button className="lg:hidden p-1 text-gray-400 hover:text-gray-600" onClick={() => setIsSidebarOpen(false)}>
              <X className="h-6 w-6" />
            </button>
          </div>
          
          <nav className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === item.id ? 'bg-agro-green text-white shadow-lg shadow-agro-green/20' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-8 border-t border-gray-100">
          <div className="bg-agro-green/5 rounded-2xl p-4">
            <p className="text-xs font-bold text-agro-green uppercase tracking-widest mb-1">Support</p>
            <p className="text-sm text-gray-600 font-medium mb-3">Need help?</p>
            <button className="text-sm font-bold text-agro-green hover:underline">Contact Support</button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        
        {/* Top Header */}
        <header className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden p-2 bg-white border border-gray-100 rounded-xl shadow-sm text-gray-500"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </button>
            <div className="hidden sm:block">
              <h1 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight capitalize">{activeTab}</h1>
              <p className="text-gray-500 text-sm font-medium">Welcome back, Farmer John!</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 md:gap-4">
            <div className="relative hidden xl:block">
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-10 pr-4 py-2.5 bg-white border border-gray-100 rounded-xl w-64 focus:ring-2 focus:ring-agro-green/50 outline-none transition-all shadow-sm"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
            <button className="relative p-2 md:p-2.5 bg-white border border-gray-100 rounded-xl text-gray-500 hover:text-agro-green transition-colors shadow-sm">
              <Bell className="h-5 w-5 md:h-6 md:w-6" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-10 h-10 md:w-12 md:h-12 bg-agro-green/10 rounded-xl flex items-center justify-center border border-agro-green/20">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200" alt="" className="w-full h-full rounded-xl object-cover" />
            </div>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <div className="space-y-6 md:space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
              {[
                { label: 'Total Revenue', value: formatPrice(farmerInfo.analytics.totalRevenue), change: '+12.5%', icon: BarChart3, color: 'text-agro-green', bg: 'bg-green-50' },
                { label: 'Active Products', value: products.length, change: '+2', icon: Package, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Total Orders', value: farmerInfo.trust.totalOrders, change: '+18.2%', icon: ShoppingBag, color: 'text-agro-accent', bg: 'bg-orange-50' },
                { label: 'Trust Score', value: farmerInfo.trust.score, change: 'Excellent', icon: Star, color: 'text-yellow-600', bg: 'bg-yellow-50' },
              ].map((stat, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl`}>
                      <stat.icon className="h-6 w-6" />
                    </div>
                    <span className="flex items-center gap-0.5 text-xs font-bold text-agro-green bg-green-50 px-2 py-1 rounded-full">
                      {stat.change} <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                  <h3 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight mt-1">{stat.value}</h3>
                </div>
              ))}
            </div>

            {/* Visuals Section */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 md:gap-8">
              
              {/* Revenue Chart Mockup */}
              <div className="xl:col-span-2 bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-lg md:text-xl font-black text-gray-900 tracking-tight">Revenue Growth</h2>
                  <select className="bg-gray-50 border-none rounded-lg text-xs font-bold text-gray-500 px-3 py-1.5 outline-none">
                    <option>Last 7 Days</option>
                  </select>
                </div>
                
                <div className="h-48 md:h-64 flex items-end justify-between gap-1 md:gap-2 pt-4">
                  {[45, 60, 35, 75, 55, 90, 65].map((val, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-3 group">
                      <div className="relative w-full h-full flex items-end">
                        <div 
                          className="w-full bg-agro-green/10 group-hover:bg-agro-green rounded-t-lg transition-all duration-500" 
                          style={{ height: `${val}%` }}
                        ></div>
                      </div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest hidden sm:block">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][idx]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Status Breakdown */}
              <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
                <h2 className="text-lg md:text-xl font-black text-gray-900 tracking-tight mb-8">Order Summary</h2>
                <div className="space-y-6">
                  {[
                    { label: 'Completed', value: farmerInfo.trust.successDeliveries, color: 'bg-agro-green', total: farmerInfo.trust.totalOrders },
                    { label: 'Pending', value: 25, color: 'bg-yellow-400', total: farmerInfo.trust.totalOrders },
                    { label: 'Cancelled', value: 15, color: 'bg-red-400', total: farmerInfo.trust.totalOrders },
                  ].map((item, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-xs font-bold mb-2 uppercase tracking-widest">
                        <span className="text-gray-500">{item.label}</span>
                        <span className="text-gray-900">{item.value}</span>
                      </div>
                      <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full ${item.color} rounded-full transition-all duration-1000`} style={{ width: `${(item.value / item.total) * 100}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Orders Table */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 md:p-8 border-b border-gray-50 flex justify-between items-center">
                <h2 className="text-lg md:text-xl font-black text-gray-900 tracking-tight">Recent Orders</h2>
                <button className="text-sm font-bold text-agro-green hover:underline">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left min-w-[600px]">
                  <thead className="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    <tr>
                      <th className="px-6 py-4">Order ID</th>
                      <th className="px-6 py-4">Customer</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Amount</th>
                      <th className="px-6 py-4 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {[
                      { id: '#ORD-7234', customer: 'Sarah Miller', product: 'Organic Tomatoes', date: 'Oct 24, 2023', status: 'Delivered', amount: '₹350.00' },
                      { id: '#ORD-7235', customer: 'Michael Chen', product: 'Fresh Spinach', date: 'Oct 23, 2023', status: 'Pending', amount: '₹125.50' },
                      { id: '#ORD-7236', customer: 'Emma Watson', product: 'Farm Fresh Eggs', date: 'Oct 23, 2023', status: 'Shipped', amount: '₹240.00' },
                      { id: '#ORD-7237', customer: 'James Wilson', product: 'Organic Carrots', date: 'Oct 22, 2023', status: 'Delivered', amount: '₹180.00' },
                    ].map((order, idx) => (
                      <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 font-bold text-gray-700 text-sm">{order.id}</td>
                        <td className="px-6 py-4 font-bold text-gray-900 text-sm">{order.customer}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                            order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-black text-gray-900 text-sm">{order.amount}</td>
                        <td className="px-6 py-4 text-center">
                          <button className="text-gray-400 hover:text-gray-600 transition-colors">
                            <MoreVertical className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-gray-50 flex items-center gap-6">
                <div className="relative">
                  <img src={farmerInfo.personal.photo} alt="" className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-md" />
                  <button className="absolute -bottom-2 -right-2 bg-agro-green text-white p-2 rounded-lg shadow-lg"><Plus className="h-4 w-4" /></button>
                </div>
                <div>
                  <h2 className="text-2xl font-black text-gray-900 tracking-tight">{farmerInfo.personal.fullName}</h2>
                  <p className="text-gray-500 font-medium">Farmer Profile • Joined {farmerInfo.personal.joinDate || 'March 2023'}</p>
                </div>
              </div>
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest">Personal Details</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Full Name</p>
                      <p className="font-bold text-gray-900">{farmerInfo.personal.fullName}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Gender</p>
                      <p className="font-bold text-gray-900">{farmerInfo.personal.gender}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Date of Birth</p>
                      <p className="font-bold text-gray-900">{farmerInfo.personal.dob}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest">Contact Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Mobile Number</p>
                      <p className="font-bold text-gray-900 flex items-center gap-2"><Phone className="h-3 w-3 text-agro-green" /> {farmerInfo.personal.mobile}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Email Address</p>
                      <p className="font-bold text-gray-900">{farmerInfo.personal.email}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'verification' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-black text-gray-900 tracking-tight">KYC & Verification</h2>
                <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" /> {farmerInfo.verification.govStatus}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Aadhaar Number</p>
                    <p className="font-bold text-gray-900">{farmerInfo.verification.aadhaar}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">PAN Card Number</p>
                    <p className="font-bold text-gray-900">{farmerInfo.verification.pan}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-2">Uploaded Certificates</h3>
                  <div className="flex flex-wrap gap-2">
                    {farmerInfo.verification.certificates.map(cert => (
                      <div key={cert} className="px-4 py-2 bg-agro-green/10 text-agro-green rounded-xl text-sm font-bold border border-agro-green/20 flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4" /> {cert}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center text-xs font-bold">
                    <span className="text-gray-400 uppercase tracking-widest">Admin Approval:</span>
                    <span className="text-agro-green uppercase tracking-widest">{farmerInfo.verification.adminApproval}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'farm' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h2 className="text-xl font-black text-gray-900 tracking-tight mb-8">Farm Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Farm Name</p>
                  <p className="font-bold text-gray-900">{farmerInfo.farm.name}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Total Area</p>
                  <p className="font-bold text-gray-900">{farmerInfo.farm.area}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Farming Type</p>
                  <p className="font-bold text-agro-green">{farmerInfo.farm.type}</p>
                </div>
                <div className="md:col-span-2 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Address</p>
                  <p className="font-bold text-gray-900">{farmerInfo.farm.address}, {farmerInfo.farm.location}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Soil Type</p>
                  <p className="font-bold text-gray-900">{farmerInfo.farm.soil}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Irrigation Method</p>
                  <p className="font-bold text-gray-900">{farmerInfo.farm.irrigation}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">GPS Coordinates</p>
                  <p className="font-bold text-gray-900">{farmerInfo.farm.coords.lat}, {farmerInfo.farm.coords.lng}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'payment' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h2 className="text-xl font-black text-gray-900 tracking-tight mb-8">Payment & Banking</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-gradient-to-br from-agro-green to-agro-dark rounded-3xl text-white shadow-lg">
                  <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-6">Primary Bank Account</p>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] opacity-60 uppercase mb-1">Bank Name</p>
                      <p className="font-bold text-lg">{farmerInfo.payment.bankName}</p>
                    </div>
                    <div>
                      <p className="text-[10px] opacity-60 uppercase mb-1">Account Number</p>
                      <p className="font-mono text-xl tracking-wider">{farmerInfo.payment.accountNo}</p>
                    </div>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-[10px] opacity-60 uppercase mb-1">IFSC Code</p>
                        <p className="font-bold">{farmerInfo.payment.ifsc}</p>
                      </div>
                      <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">Verified</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="p-6 bg-blue-50 rounded-3xl border border-blue-100">
                    <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">UPI ID</p>
                    <div className="flex justify-between items-center">
                      <p className="font-black text-xl text-blue-700">{farmerInfo.payment.upiId}</p>
                      <button className="text-blue-500 hover:text-blue-700 transition-colors"><Plus className="h-5 w-5" /></button>
                    </div>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                    <h3 className="font-bold text-gray-900 mb-2">Recent Payouts</h3>
                    <p className="text-sm text-gray-500">Last payout of <span className="font-bold text-gray-900">₹8,450.00</span> was on Oct 20, 2023.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'logistics' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h2 className="text-xl font-black text-gray-900 tracking-tight mb-8">Logistics & Delivery</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Delivery Radius</p>
                  <p className="font-bold text-gray-900">{farmerInfo.logistics.radius}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Pickup Location</p>
                  <p className="font-bold text-gray-900">{farmerInfo.logistics.pickup}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Vehicle Info</p>
                  <p className="font-bold text-gray-900">{farmerInfo.logistics.vehicle}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Transport Support</p>
                  <p className="font-bold text-agro-green">{farmerInfo.logistics.transport}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Estimated Time</p>
                  <p className="font-bold text-gray-900">{farmerInfo.logistics.deliveryTime}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Availability</p>
                  <p className="font-bold text-gray-900">{farmerInfo.logistics.availability}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'smart-features' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              <div className="bg-blue-600 p-8 rounded-3xl text-white shadow-xl shadow-blue-200">
                <CloudSun className="h-10 w-10 mb-6" />
                <h3 className="text-xl font-black mb-2">Weather Alerts</h3>
                <p className="text-blue-100 text-sm mb-6">Heavy rain expected in 48 hours. Secure your harvested crops.</p>
                <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all">View Details</button>
              </div>
              <div className="bg-agro-green p-8 rounded-3xl text-white shadow-xl shadow-agro-green/20">
                <Lightbulb className="h-10 w-10 mb-6" />
                <h3 className="text-xl font-black mb-2">AI Crop Suggestion</h3>
                <p className="text-green-100 text-sm mb-6">Based on soil type and season, consider planting <span className="font-bold underline">Carrots</span> next month.</p>
                <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all">Get Report</button>
              </div>
              <div className="bg-gray-900 p-8 rounded-3xl text-white shadow-xl">
                <MessageSquare className="h-10 w-10 mb-6 text-agro-accent" />
                <h3 className="text-xl font-black mb-2">Price Negotiation</h3>
                <p className="text-gray-400 text-sm mb-6">A buyer is asking for ₹3.20/kg for Tomatoes. You have 2 pending offers.</p>
                <button className="bg-agro-accent px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all">Open Offers</button>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h2 className="text-xl font-black text-gray-900 tracking-tight mb-8">Language Support</h2>
              <div className="flex gap-4">
                {['English', 'Hindi', 'Marathi'].map(lang => (
                  <button key={lang} className={`px-6 py-3 rounded-2xl font-bold border transition-all ${lang === 'English' ? 'bg-agro-green text-white border-agro-green' : 'bg-white text-gray-500 border-gray-200 hover:border-agro-green'}`}>
                    {lang}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center">
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Repeat Customers</p>
                 <h3 className="text-4xl font-black text-agro-green">{farmerInfo.analytics.repeatCustomers}</h3>
               </div>
               <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center">
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Customer Growth</p>
                 <h3 className="text-4xl font-black text-blue-600">{farmerInfo.analytics.customerGrowth}</h3>
               </div>
               <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center">
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Best Selling</p>
                 <h3 className="text-xl font-black text-gray-900">{farmerInfo.analytics.bestSelling}</h3>
               </div>
             </div>
             <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
               <h2 className="text-xl font-black text-gray-900 tracking-tight mb-8">Sales Reports</h2>
               <div className="h-64 bg-gray-50 rounded-2xl border border-dashed border-gray-200 flex items-center justify-center text-gray-400 font-medium">
                 Detailed Analytics Visualization Placeholder
               </div>
             </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h2 className="text-xl font-black text-gray-900 tracking-tight mb-8">Security Information</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                  <div className="flex items-center gap-4">
                    <div className="bg-agro-green/10 p-3 rounded-xl"><Lock className="h-6 w-6 text-agro-green" /></div>
                    <div>
                      <p className="font-bold text-gray-900">JWT Authentication</p>
                      <p className="text-xs text-gray-500">Your session is secured using industry-standard tokens.</p>
                    </div>
                  </div>
                  <span className="text-xs font-black text-agro-green uppercase tracking-widest">Active</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-100 p-3 rounded-xl"><ShieldCheck className="h-6 w-6 text-blue-600" /></div>
                    <div>
                      <p className="font-bold text-gray-900">Encrypted Sensitive Data</p>
                      <p className="text-xs text-gray-500">Aadhaar and PAN details are stored in encrypted format.</p>
                    </div>
                  </div>
                  <span className="text-xs font-black text-blue-600 uppercase tracking-widest">Encrypted</span>
                </div>
                <div className="pt-6 border-t border-gray-100">
                  <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-4">Login History</h3>
                  <div className="space-y-3">
                    {farmerInfo.security.loginHistory.map((login, idx) => (
                      <div key={idx} className="flex justify-between text-sm font-medium text-gray-600 bg-gray-50/50 p-3 rounded-xl">
                        <span>New Login from Chrome on Windows</span>
                        <span className="text-gray-400">{login}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight">Active Listings</h2>
              <Link 
                to="/dashboard/farmer/add-product"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-agro-green text-white px-6 py-3 rounded-2xl font-bold hover:bg-agro-dark transition-all shadow-lg shadow-agro-green/20"
              >
                <Plus className="h-5 w-5" /> Add Product
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
              {products.map(product => (
                <div key={product.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-gray-100 w-14 h-14 rounded-xl flex items-center justify-center border border-gray-200">
                      <Package className="h-7 w-7 text-agro-green" />
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                      product.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {product.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{product.title}</h3>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">{product.category}</p>
                  
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Price</p>
                      <p className="text-xl font-black text-agro-green">{formatPrice(product.price)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Stock</p>
                      <p className="font-bold text-gray-900">{product.stock} units</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
