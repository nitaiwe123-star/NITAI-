import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { Search, Filter, ChevronDown } from 'lucide-react';

const PRODUCTS = [
  { id: 'gold-pass', title: 'Gold Pass (গোন্ড পাস)', image: 'https://supercell.com/images/c2349842f1f4c71856/coc_goldpass.jpg', category: 'Pass', price: 599, oldPrice: 750, discount: '20% Off', rating: 4.9 },
  { id: 'gems-500', title: '500 Gems Top-Up', image: 'https://supercell.com/images/d3c49842f1f4c71856/coc_gems.jpg', category: 'Gems', price: 450, rating: 4.8 },
  { id: 'gems-1200', title: '1200 Gems Top-Up', image: 'https://supercell.com/images/d3c49842f1f4c71856/coc_gems.jpg', category: 'Gems', price: 950, rating: 4.9 },
  { id: 'event-pass', title: 'Event Pass (ইভেন্ট পাস)', image: 'https://supercell.com/images/a1b49842f1f4c71856/coc_eventpass.jpg', category: 'Pass', price: 390, oldPrice: 450, discount: 'Popular', rating: 4.9 },
  { id: 'gems-2500', title: '2500 Gems Top-Up', image: 'https://supercell.com/images/d3c49842f1f4c71856/coc_gems.jpg', category: 'Gems', price: 1850, rating: 5.0 },
  { id: 'gems-6500', title: '6500 Gems Top-Up', image: 'https://supercell.com/images/d3c49842f1f4c71856/coc_gems.jpg', category: 'Gems', price: 4500, rating: 5.0 },
  { id: 'th-15', title: 'TH15 Semi Max Account', image: 'https://supercell.com/images/f9e49842f1f4c71856/coc_account.jpg', category: 'Account', price: 25000, rating: 4.9 },
  { id: 'th-13', title: 'TH13 Full Max Account', image: 'https://supercell.com/images/f9e49842f1f4c71856/coc_account.jpg', category: 'Account', price: 12000, rating: 4.8 },
];

const CATEGORIES = ['All', 'Pass', 'Gems', 'Account', 'Packages'];

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <div className="space-y-2">
          <h1 className="text-4xl font-display font-black tracking-tighter">OUR <span className="text-neon-green">SHOP</span></h1>
          <p className="font-bengali text-gray-400">আপনার পছন্দের গেম আইটেমটি বেছে নিন</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-neon-green transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="সার্চ করুন..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="glass pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:border-neon-green w-full sm:w-64 font-bengali transition-all"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-3 rounded-xl font-display font-bold text-xs uppercase tracking-widest whitespace-nowrap transition-all ${
                  selectedCategory === cat 
                    ? 'bg-neon-green text-dark-bg shadow-[0_0_15px_rgba(0,255,102,0.3)]' 
                    : 'glass text-gray-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 glass rounded-3xl">
          <p className="font-bengali text-gray-400">আপনার সার্চ করা পণ্যটি পাওয়া যায়নি।</p>
        </div>
      )}
    </div>
  );
}
