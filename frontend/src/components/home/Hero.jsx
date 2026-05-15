import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <div className="relative bg-agro-green overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=2000" 
          alt="Agriculture Field" 
          className="w-full h-full object-cover opacity-20 object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-agro-dark/90 to-agro-green/40"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="py-20 md:py-36 max-w-2xl">
          <span className="inline-block py-1.5 px-4 rounded-full bg-agro-accent/20 text-agro-accent font-bold text-sm mb-6 border border-agro-accent/30 tracking-wide">
            100% ORGANIC & FRESH
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight">
            Fresh From Farm <br/>
            <span className="text-agro-accent">Direct To You</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed max-w-xl font-light">
            Join AgroAIS to support local farmers and get the freshest, highest quality agricultural products delivered straight to your door.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/products" className="bg-agro-accent hover:bg-yellow-500 text-agro-dark font-bold py-4 px-8 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-agro-accent/20 hover:-translate-y-1">
              Shop Produce <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to="/register" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold py-4 px-8 rounded-xl transition-all flex items-center justify-center hover:-translate-y-1">
              Become a Farmer
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
