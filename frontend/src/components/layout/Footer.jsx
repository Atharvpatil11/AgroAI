import { Sprout, Mail, Phone, MapPin, Globe, MessageCircle, Rss } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-agro-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Sprout className="h-8 w-8 text-agro-accent" />
              <span className="font-extrabold text-2xl text-white tracking-tight">Agro<span className="text-agro-accent">AIS</span></span>
            </div>
            <p className="text-sm leading-relaxed mb-8 text-gray-400">
              Connecting local farmers directly with consumers for fresh, organic, and sustainable agricultural products. Building a better food system together.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-agro-accent hover:text-white transition-all"><Globe className="h-5 w-5" /></a>
              <a href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-agro-accent hover:text-white transition-all"><MessageCircle className="h-5 w-5" /></a>
              <a href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-agro-accent hover:text-white transition-all"><Rss className="h-5 w-5" /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-agro-accent transition-colors flex items-center gap-2"><span className="h-1 w-1 bg-gray-500 rounded-full"></span> About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-agro-accent transition-colors flex items-center gap-2"><span className="h-1 w-1 bg-gray-500 rounded-full"></span> Our Farmers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-agro-accent transition-colors flex items-center gap-2"><span className="h-1 w-1 bg-gray-500 rounded-full"></span> Shop Produce</a></li>
              <li><a href="#" className="text-gray-400 hover:text-agro-accent transition-colors flex items-center gap-2"><span className="h-1 w-1 bg-gray-500 rounded-full"></span> Blog & News</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Support</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-agro-accent transition-colors flex items-center gap-2"><span className="h-1 w-1 bg-gray-500 rounded-full"></span> FAQ</a></li>
              <li><a href="#" className="text-gray-400 hover:text-agro-accent transition-colors flex items-center gap-2"><span className="h-1 w-1 bg-gray-500 rounded-full"></span> Shipping Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-agro-accent transition-colors flex items-center gap-2"><span className="h-1 w-1 bg-gray-500 rounded-full"></span> Returns & Refunds</a></li>
              <li><a href="#" className="text-gray-400 hover:text-agro-accent transition-colors flex items-center gap-2"><span className="h-1 w-1 bg-gray-500 rounded-full"></span> Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Info</h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-agro-accent" />
                </div>
                <span className="text-sm text-gray-400 mt-1">123 Agriculture Way,<br/>Farmville, CA 90210</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5 text-agro-accent" />
                </div>
                <span className="text-sm text-gray-400">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5 text-agro-accent" />
                </div>
                <span className="text-sm text-gray-400">support@agroais.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} AgroAIS Marketplace. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
