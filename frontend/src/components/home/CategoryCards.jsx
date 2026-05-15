const categories = [
  { id: 1, name: 'Vegetables', count: '124 Items', icon: '🥕', bg: 'bg-orange-50', text: 'text-orange-600', ring: 'group-hover:ring-orange-200' },
  { id: 2, name: 'Fruits', count: '86 Items', icon: '🍎', bg: 'bg-red-50', text: 'text-red-600', ring: 'group-hover:ring-red-200' },
  { id: 3, name: 'Grains', count: '45 Items', icon: '🌾', bg: 'bg-yellow-50', text: 'text-yellow-700', ring: 'group-hover:ring-yellow-200' },
  { id: 4, name: 'Organic', count: '210 Items', icon: '🥬', bg: 'bg-green-50', text: 'text-green-600', ring: 'group-hover:ring-green-200' },
];

export default function CategoryCards() {
  return (
    <section className="py-20 bg-agro-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-agro-green font-bold tracking-wider uppercase text-sm mb-2 block">Top Categories</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Browse by Category</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">Discover the freshest produce categorized for your convenience and quick access.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {categories.map((cat) => (
            <div key={cat.id} className="group cursor-pointer bg-white border border-gray-100 rounded-3xl p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ring-1 ring-transparent hover:ring-gray-100">
              <div className={`w-24 h-24 mx-auto rounded-full ${cat.bg} flex items-center justify-center text-5xl mb-6 group-hover:scale-110 transition-transform duration-300 ring-8 ring-transparent ${cat.ring}`}>
                {cat.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-agro-green transition-colors">{cat.name}</h3>
              <p className="text-gray-500 font-medium">{cat.count}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
