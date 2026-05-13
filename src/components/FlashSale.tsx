import { motion } from 'motion/react';
import { Timer, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';

const SALE_PRODUCT = {
  id: 'gold-pass-flash',
  title: 'Gold Pass (গোন্ড পাস)',
  image: 'https://supercell.com/images/c2349842f1f4c71856/coc_goldpass.jpg',
  category: 'Pass',
  price: 550,
  oldPrice: 750,
  discount: 'Flash Sale',
  rating: 4.9,
};

export default function FlashSale() {
  const [timeLeft, setTimeLeft] = useState(7200); // 2 hours

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return { h, m, s };
  };

  const time = formatTime(timeLeft);

  return (
    <section className="container mx-auto px-4">
      <div className="glass rounded-3xl p-8 border-neon-orange/20 relative overflow-hidden">
        {/* Animated Background Line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-orange to-transparent opacity-50"></div>

        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="md:w-1/3 space-y-6">
            <div className="flex items-center gap-3 text-neon-orange">
              <Zap size={24} className="fill-current animate-pulse" />
              <h2 className="text-3xl font-display font-black tracking-tighter">FLASH <span className="text-white">SALE</span></h2>
            </div>
            
            <p className="font-bengali text-gray-400">এই অফারটি শেষ হওয়ার আগে লুফে নিন! শুধু মাত্র সীমিত সময়ের জন্য।</p>
            
            <div className="flex gap-4">
              {[
                { label: 'Hrs', value: time.h },
                { label: 'Min', value: time.m },
                { label: 'Sec', value: time.s },
              ].map((t, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-14 h-14 glass rounded-xl flex items-center justify-center font-display font-bold text-2xl text-neon-orange border-neon-orange/20">
                    {t.value.toString().padStart(2, '0')}
                  </div>
                  <span className="text-[10px] uppercase font-display font-bold text-gray-500 mt-2">{t.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ProductCard product={SALE_PRODUCT} />
            <ProductCard product={{...SALE_PRODUCT, id: 'gems-sale', title: '1200 Gems Pack', price: 950, oldPrice: 1200}} />
            <ProductCard product={{...SALE_PRODUCT, id: 'pass-sale', title: 'Event Pass', price: 350, oldPrice: 450}} />
          </div>
        </div>
      </div>
    </section>
  );
}
