import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  UserCheck, 
  Package, 
  ShoppingBag, 
  AlertTriangle, 
  BarChart3, 
  Settings, 
  Bell, 
  Search, 
  MoreVertical,
  CheckCircle2,
  XCircle,
  TrendingUp,
  ArrowUpRight,
  ShieldAlert,
  Menu,
  X
} from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Mock analytics
  const stats = [
    { label: 'Total Users', value: '1,284', change: '+14%', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Verified Farmers', value: '452', change: '+8%', icon: UserCheck, color: 'text-agro-green', bg: 'bg-green-50' },
    { label: 'Monthly Revenue', value: '₹4,52,100', change: '+22%', icon: BarChart3, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Pending Complaints', value: '12', change: '-4', icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  const pendingFarmers = [
    { id: 1, name: 'Robert Green', email: 'robert@farms.com', farmName: 'Green Valley', location: 'Oregon, USA', joined: 'Oct 24, 2023' },
    { id: 2, name: 'Alice Thompson', email: 'alice@nature.com', farmName: 'Pure Nature', location: 'California, USA', joined: 'Oct 23, 2023' },
  ];

  const recentComplaints = [
    { id: '#CMP-1024', user: 'Mark Doe', subject: 'Delayed Delivery', status: 'High', date: '2 hours ago' },
    { id: '#CMP-1025', user: 'Jane Smith', subject: 'Damaged Product', status: 'Medium', date: '5 hours ago' },
  ];

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 800);
  }, []);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'farmers', label: 'Farmer Verification', icon: UserCheck },
    { id: 'products', label: 'Product Moderation', icon: Package },
    { id: 'orders', label: 'Order History', icon: ShoppingBag },
    { id: 'complaints', label: 'Complaints', icon: AlertTriangle },
    { id: 'settings', label: 'System Settings', icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50 overflow-x-hidden">
      
      {/* Sidebar Overlay for Mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-md"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Admin Sidebar */}
      <aside className={`fixed inset-y-0 left-0 w-64 bg-gray-900 border-r border-gray-800 z-50 lg:sticky lg:h-screen lg:flex flex-col transition-transform duration-300 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-8 flex-1">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-2">
              <div className="bg-agro-accent p-1.5 rounded-lg text-white font-black text-xl tracking-tighter shadow-lg shadow-agro-accent/20">A</div>
              <span className="font-black text-xl text-white tracking-tight">Admin<span className="text-agro-accent">Panel</span></span>
            </div>
            <button className="lg:hidden p-1 text-gray-400 hover:text-white" onClick={() => setIsSidebarOpen(false)}>
              <X className="h-6 w-6" />
            </button>
          </div>
          
          <nav className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === item.id ? 'bg-agro-accent text-white shadow-lg shadow-agro-accent/30' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
              >
                <item.icon className="h-5 w-5" />
                <span className="text-sm">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-8 border-t border-gray-800">
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <ShieldAlert className="h-4 w-4 text-red-400" />
              <span className="text-[10px] font-black text-white uppercase tracking-widest">Secure Mode</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Admin Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        
        {/* Admin Header */}
        <header className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden p-2 bg-white border border-gray-100 rounded-xl shadow-sm text-gray-500"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </button>
            <div className="hidden sm:block">
              <h1 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight capitalize">{activeTab.replace('-', ' ')}</h1>
              <p className="text-gray-500 text-xs font-medium italic">AgroAIS Central Control Center</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 md:gap-4">
            <div className="relative hidden xl:block">
              <input 
                type="text" 
                placeholder="Search database..." 
                className="pl-10 pr-4 py-2.5 bg-white border border-gray-100 rounded-xl w-72 focus:ring-2 focus:ring-agro-accent/30 outline-none transition-all shadow-sm"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
            <button className="relative p-2 md:p-2.5 bg-white border border-gray-100 rounded-xl text-gray-500 hover:text-agro-accent transition-colors shadow-sm">
              <Bell className="h-5 w-5 md:h-6 md:w-6" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-agro-accent rounded-full border-2 border-white"></span>
            </button>
            <div className="w-10 h-10 md:w-12 md:h-12 bg-agro-accent/10 rounded-xl flex items-center justify-center border border-agro-accent/20 text-agro-accent">
              <Users className="h-5 w-5 md:h-6 md:w-6" />
            </div>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <div className="space-y-6 md:space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* Admin Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
              {stats.map((stat, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl`}>
                      <stat.icon className="h-6 w-6" />
                    </div>
                    <span className={`text-[10px] font-black px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                  <h3 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight mt-1">{stat.value}</h3>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 md:gap-8">
              {/* Platform Revenue Chart */}
              <div className="xl:col-span-2 bg-gray-900 p-6 md:p-8 rounded-3xl shadow-xl border border-gray-800 text-white overflow-hidden">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-lg md:text-xl font-black tracking-tight flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-agro-accent" /> Platform Revenue
                  </h2>
                  <div className="hidden sm:flex gap-2">
                    <button className="text-[8px] font-black uppercase tracking-widest bg-agro-accent px-3 py-1.5 rounded-lg">Month</button>
                  </div>
                </div>
                <div className="h-48 md:h-64 flex items-end justify-between gap-1 md:gap-2">
                  {[20, 35, 25, 45, 60, 50, 75, 65, 85, 70, 95, 100].map((val, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-3 group">
                      <div className="relative w-full h-full flex items-end">
                        <div 
                          className="w-full bg-agro-accent/20 group-hover:bg-agro-accent rounded-t-lg transition-all duration-500" 
                          style={{ height: `${val}%` }}
                        ></div>
                      </div>
                      <span className="text-[8px] font-bold text-gray-500 uppercase hidden md:block">
                        {['J','F','M','A','M','J','J','A','S','O','N','D'][idx]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pending Verification Summary */}
              <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
                <h2 className="text-lg md:text-xl font-black text-gray-900 tracking-tight mb-8">Verification</h2>
                <div className="space-y-4">
                  {pendingFarmers.map(farmer => (
                    <div key={farmer.id} className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                      <p className="font-bold text-gray-900 text-sm">{farmer.farmName}</p>
                      <p className="text-[10px] text-gray-500 mb-4">{farmer.name} • {farmer.location}</p>
                      <div className="flex gap-2">
                        <button className="flex-1 bg-agro-green text-white py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-agro-dark">Approve</button>
                        <button className="px-3 bg-red-50 text-red-500 py-1.5 rounded-lg border border-red-100"><XCircle className="h-4 w-4" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Complaints Management Table */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 md:p-8 border-b border-gray-50 flex justify-between items-center bg-red-50/30">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  <h2 className="text-lg md:text-xl font-black text-gray-900 tracking-tight">Complaints</h2>
                </div>
                <button className="text-[10px] font-black uppercase tracking-widest text-red-600 hover:underline">Urgent</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left min-w-[600px]">
                  <thead className="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    <tr>
                      <th className="px-6 py-4">ID</th>
                      <th className="px-6 py-4">User</th>
                      <th className="px-6 py-4">Priority</th>
                      <th className="px-6 py-4">Time</th>
                      <th className="px-6 py-4 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {recentComplaints.map((comp, idx) => (
                      <tr key={idx} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-bold text-gray-700 text-sm">{comp.id}</td>
                        <td className="px-6 py-4 font-bold text-gray-900 text-sm">{comp.user}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-tighter ${comp.status === 'High' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                            {comp.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-400 text-[10px] font-black uppercase">{comp.date}</td>
                        <td className="px-6 py-4 text-center">
                          <button className="bg-gray-900 text-white px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest">Resolve</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </main>
    </div>
  );
}
