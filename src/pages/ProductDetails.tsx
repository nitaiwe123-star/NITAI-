import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { ShoppingCart, ShieldCheck, Zap, Info, ArrowLeft, Star, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function ProductDetails() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  // Mock data for demo
  const product = {
    id,
    title: id === 'gold-pass' ? 'Gold Pass (গোন্ড পাস)' : 'Premium COC Product',
    price: 599,
    oldPrice: 750,
    category: 'Pass',
    rating: 4.9,
    reviews: 124,
    description: 'এটি ক্ল্যাশ অফ ক্ল্যানস এর গোল্ড পাস। এটি ব্যবহার করে আপনি গেমে বিভিন্ন এক্সক্লুসিভ আইটেম আনলক করতে পারবেন। আমাদের থেকে কিনলে আপনি ১ মিনিটের মধ্যে ডেলিভারি পাবেন।',
    image: 'https://supercell.com/images/c2349842f1f4c71856/coc_goldpass.jpg',
    features: [
      '১ মিনিটের মধ্যে ডেলিভারি',
      '১০০% সেফ এবং অথেন্টিক',
      'বিকাশ/নগদ পেমেন্ট সাপোর্টেড',
      '২৪/৭ কাস্টমার সাপোর্ট',
    ]
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <Link to="/shop" className="inline-flex items-center gap-2 text-gray-400 hover:text-neon-green transition-colors mb-8">
        <ArrowLeft size={18} />
        <span className="font-bengali">শপে ফিরে যান</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Product Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4"
        >
          <div className="aspect-square rounded-3xl overflow-hidden glass border-white/10 group">
            <img 
              src={product.image} 
              alt={product.title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="aspect-square rounded-xl glass border-white/5 overflow-hidden">
                <img src={product.image} alt="" className="w-full h-full object-cover grayscale block opacity-50" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 bg-neon-green/10 text-neon-green text-[10px] font-display font-bold uppercase tracking-widest rounded-full border border-neon-green/20">
                {product.category}
              </span>
              <div className="flex items-center gap-1 text-neon-orange">
                <Star size={16} className="fill-current" />
                <span className="font-display font-bold">{product.rating}</span>
                <span className="text-gray-500 text-xs">({product.reviews} Reviews)</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight">{product.title}</h1>
            
            <div className="flex items-center gap-4">
              <span className="text-4xl font-display font-black text-neon-green">৳{product.price}</span>
              <span className="text-xl text-gray-500 line-through">৳{product.oldPrice}</span>
            </div>

            <p className="font-bengali text-gray-400 leading-relaxed text-lg">
              {product.description}
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {product.features.map((f, i) => (
              <div key={i} className="flex items-center gap-3 glass p-4 rounded-xl border-white/5">
                <div className="w-8 h-8 bg-neon-green/10 rounded-lg flex items-center justify-center text-neon-green">
                  <ShieldCheck size={18} />
                </div>
                <span className="font-bengali text-xs text-gray-300">{f}</span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="space-y-6 pt-6 border-t border-white/5">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 glass rounded-xl p-1 px-4 h-14">
                <button onClick={() => setQuantity(q => Math.max(1, q-1))} className="text-neon-green hover:scale-125 transition-transform">
                  <span className="text-2xl font-bold">−</span>
                </button>
                <span className="w-12 text-center font-display font-bold text-xl">{quantity}</span>
                <button onClick={() => setQuantity(q => q+1)} className="text-neon-green hover:scale-125 transition-transform">
                  <span className="text-2xl font-bold">+</span>
                </button>
              </div>
              <button className="h-14 flex-grow bg-neon-green text-dark-bg font-bold rounded-xl flex items-center justify-center gap-3 hover:scale-[1.02] transition-all shadow-[0_0_20px_rgba(0,255,102,0.3)]">
                <ShoppingCart size={20} />
                <span className="font-bengali text-lg">কার্টে যোগ করুন</span>
              </button>
              <button className="h-14 w-14 glass rounded-xl flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors">
                <Heart size={24} />
              </button>
            </div>

            <Link
              to="/checkout"
              className="w-full h-14 bg-neon-orange text-dark-bg font-bold rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-all shadow-[0_0_20px_rgba(255,153,0,0.3)]"
            >
              <Zap size={20} className="fill-current" />
              <span className="font-bengali text-lg">সরাসরি কিনুন</span>
            </Link>
          </div>

          {/* Trust Badge */}
          <div className="flex items-center gap-2 text-gray-500 text-xs font-bengali justify-center">
            <ShieldCheck size={14} />
            <span>নিরাপদ পেমেন্ট এবং ডাটা এনক্রিপশন</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
