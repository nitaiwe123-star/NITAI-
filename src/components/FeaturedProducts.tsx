import { motion } from 'motion/react';
import ProductCard from './ProductCard';

const FEATURED = [
  {
    id: 'gold-pass',
    title: 'Gold Pass (গোন্ড পাস)',
    image: 'https://supercell.com/images/c2349842f1f4c71856/coc_goldpass.jpg',
    category: 'Pass',
    price: 599,
    oldPrice: 750,
    discount: '20% Off',
    rating: 4.9,
  },
  {
    id: 'gems-500',
    title: '500 Gems Top-Up',
    image: 'https://supercell.com/images/d3c49842f1f4c71856/coc_gems.jpg',
    category: 'Gems',
    price: 450,
    rating: 4.8,
  },
  {
    id: 'event-pass',
    title: 'Event Pass (ইভেন্ট পাস)',
    image: 'https://supercell.com/images/a1b49842f1f4c71856/coc_eventpass.jpg',
    category: 'Pass',
    price: 390,
    oldPrice: 450,
    discount: 'Popular',
    rating: 4.9,
  },
  {
    id: 'th-account',
    title: 'TH14 Max Account',
    image: 'https://supercell.com/images/f9e49842f1f4c71856/coc_account.jpg',
    category: 'Account',
    price: 15000,
    rating: 5.0,
  },
];

export default function FeaturedProducts() {
  return (
    <section className="container mx-auto px-4">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-display font-black tracking-tighter">
            FEATURED <span className="text-neon-green">TOP-UPS</span>
          </h2>
          <p className="font-bengali text-gray-400 mt-2">আমাদের জনপ্রিয় সব অফারগুলো দেখে নিন</p>
        </div>
        <Link to="/shop" className="text-neon-green hover:underline font-bold text-sm">View All</Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {FEATURED.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
