import { Star } from 'lucide-react';

const farmers = [
  { id: 1, name: 'John Doe', farm: 'Sunnydale Farms', rating: 4.9, reviews: 124, image: 'https://images.unsplash.com/photo-1595856728087-4d924f7fc48a?auto=format&fit=crop&q=80&w=400' },
  { id: 2, name: 'Maria Garcia', farm: 'Green Valley Organic', rating: 4.8, reviews: 89, image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=400' },
  { id: 3, name: 'David Smith', farm: 'Smith Heritage Farm', rating: 5.0, reviews: 204, image: 'https://images.unsplash.com/photo-1560343776-97e7d202ff0e?auto=format&fit=crop&q=80&w=400' },
];

export default function TopFarmers() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-agro-green font-bold tracking-wider uppercase text-sm mb-2 block">Our Partners</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Top Rated Farmers</h2>
          </div>
          <button className="hidden md:block text-agro-green font-semibold hover:text-agro-dark transition-colors">
            View All Farmers &rarr;
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {farmers.map((farmer) => (
            <div key={farmer.id} className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="h-48 overflow-hidden">
                <img src={farmer.image} alt={farmer.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 relative">
                <div className="absolute -top-10 right-6 bg-white p-2 rounded-2xl shadow-lg">
                  <div className="bg-yellow-50 text-yellow-600 font-bold px-3 py-1 rounded-xl flex items-center gap-1">
                    <Star className="h-4 w-4 fill-current" /> {farmer.rating}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-agro-green transition-colors">{farmer.name}</h3>
                <p className="text-gray-500 mb-4">{farmer.farm}</p>
                <div className="flex justify-between items-center border-t border-gray-100 pt-4 mt-4">
                  <span className="text-sm text-gray-500">{farmer.reviews} reviews</span>
                  <button className="text-agro-green font-semibold hover:text-agro-dark">View Profile</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button className="w-full mt-8 md:hidden text-agro-green font-semibold py-3 border border-agro-green rounded-xl hover:bg-agro-green hover:text-white transition-colors">
          View All Farmers
        </button>
      </div>
    </section>
  );
}
