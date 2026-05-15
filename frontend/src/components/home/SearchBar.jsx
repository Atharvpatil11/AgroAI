import { Search, MapPin } from 'lucide-react';

export default function SearchBar() {
  return (
    <div className="max-w-4xl mx-auto -mt-10 relative z-20 px-4">
      <div className="bg-white rounded-2xl shadow-xl p-3 md:p-4 flex flex-col md:flex-row gap-3 items-center border border-gray-100">
        
        <div className="relative flex-grow w-full">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input 
            type="text" 
            className="block w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-transparent rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-agro-green focus:bg-white transition-all font-medium" 
            placeholder="What are you looking for? (e.g. Organic Tomatoes)" 
          />
        </div>
        
        <div className="relative w-full md:w-64 shrink-0">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <MapPin className="h-5 w-5 text-gray-400" />
          </div>
          <select className="block w-full pl-12 pr-10 py-3.5 bg-gray-50 border border-transparent rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-agro-green focus:bg-white appearance-none cursor-pointer font-medium">
            <option>All Locations</option>
            <option>California</option>
            <option>Texas</option>
            <option>Florida</option>
            <option>New York</option>
          </select>
        </div>
        
        <button className="w-full md:w-auto shrink-0 bg-agro-green hover:bg-agro-dark text-white font-bold py-3.5 px-8 rounded-xl transition-colors shadow-md shadow-agro-green/30">
          Search
        </button>
      </div>
    </div>
  );
}
