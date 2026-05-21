import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Phone, Shield, Calendar, MapPin, Edit, LogOut, Sprout, ShoppingBag, CreditCard, LayoutDashboard, ShieldAlert } from 'lucide-react';

export default function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="h-48 bg-gradient-to-r from-agro-green to-agro-dark relative">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/leaf.png")' }}></div>
            <button className="absolute top-6 right-6 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white p-2.5 rounded-xl transition-all border border-white/30">
              <Edit className="h-5 w-5" />
            </button>
          </div>
          
          <div className="px-8 pb-8 relative">
            <div className="flex flex-col md:flex-row md:items-end -mt-16 mb-6 gap-6">
              <div className="w-32 h-32 bg-white rounded-3xl p-1.5 shadow-2xl relative">
                <div className="w-full h-full bg-agro-green/10 rounded-[1.25rem] flex items-center justify-center border-2 border-gray-50">
                  <User className="h-16 w-16 text-agro-green" />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-agro-accent text-white p-2 rounded-xl border-4 border-white">
                  <Shield className="h-4 w-4" />
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="text-3xl font-black text-gray-900 tracking-tight">{user.name || 'User Name'}</h1>
                  <span className="bg-agro-green/10 text-agro-green px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-agro-green/20">
                    {user.role || 'BUYER'}
                  </span>
                </div>
                <p className="text-gray-500 font-medium flex items-center gap-1">
                  <MapPin className="h-4 w-4" /> Local Community Member
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                {user.role === 'FARMER' && (
                  <Link 
                    to="/dashboard/farmer"
                    className="bg-agro-green text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all hover:bg-agro-dark shadow-lg shadow-agro-green/20"
                  >
                    <LayoutDashboard className="h-5 w-5" /> Go to Dashboard
                  </Link>
                )}
                {user.role === 'ADMIN' && (
                  <Link 
                    to="/dashboard/admin"
                    className="bg-agro-accent text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all hover:bg-agro-dark shadow-lg shadow-agro-accent/20"
                  >
                    <ShieldAlert className="h-5 w-5" /> Admin Panel
                  </Link>
                )}
                <button 
                  onClick={handleLogout}
                  className="bg-red-50 hover:bg-red-100 text-red-600 px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all active:scale-95 border border-red-100"
                >
                  <LogOut className="h-5 w-5" /> Logout
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-gray-100 pt-8">
              <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Mail className="h-5 w-5 text-agro-green" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Email Address</p>
                  <p className="font-semibold text-gray-700 truncate max-w-[150px]">{user.email || 'N/A'}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Phone className="h-5 w-5 text-agro-green" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Phone Number</p>
                  <p className="font-semibold text-gray-700">{user.phoneNumber || user.phone || 'Not provided'}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Calendar className="h-5 w-5 text-agro-green" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Joined Since</p>
                  <p className="font-semibold text-gray-700">May 2026</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
          
          {/* Quick Stats */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <h2 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
              <Sprout className="h-6 w-6 text-agro-green" /> Your Activity
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-green-50 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="bg-white p-2 rounded-lg">
                    <ShoppingBag className="h-5 w-5 text-agro-green" />
                  </div>
                  <span className="font-bold text-gray-700">Total Orders</span>
                </div>
                <span className="text-xl font-black text-agro-green">0</span>
              </div>
              
              <div className="flex justify-between items-center p-4 bg-blue-50 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="bg-white p-2 rounded-lg">
                    <CreditCard className="h-5 w-5 text-blue-600" />
                  </div>
                  <span className="font-bold text-gray-700">Agro Credits</span>
                </div>
                <span className="text-xl font-black text-blue-600">$0.00</span>
              </div>
            </div>
          </div>

          {/* Account Settings Shortcut */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <h2 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
              <Shield className="h-6 w-6 text-agro-accent" /> Security
            </h2>
            <div className="space-y-4">
              <button className="w-full flex items-center justify-between p-4 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-all text-left">
                <span className="font-bold text-gray-700">Change Password</span>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </button>
              <button className="w-full flex items-center justify-between p-4 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-all text-left">
                <span className="font-bold text-gray-700">Two-Factor Auth</span>
                <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest">Disabled</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

function ChevronRight(props) {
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
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}
