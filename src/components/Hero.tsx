import { motion } from 'motion/react';
import { Shield, Zap, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-[60vh] md:min-h-[80vh] flex items-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-green/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-orange/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 glass rounded-full border-neon-green/30">
            <TrendingUp size={16} className="text-neon-green" />
            <span className="text-xs font-display font-medium text-neon-green tracking-wider uppercase">New Season Now Live</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-black leading-tight">
            সহজে নিন <br />
            <span className="text-neon-green drop-shadow-[0_0_15px_rgba(0,255,102,0.5)]">EVENT PASS</span>
          </h1>
          
          <p className="font-bengali text-lg text-gray-400 max-w-lg leading-relaxed">
            ক্ল্যাশ অফ ক্ল্যানস-এর জন্য সেরা রেটে জেমস, গোল্ড পাস এবং ইভেন্ট পাস কিনুন একদম নিরাপদে ও তাত্ক্ষণিক ডেলিভারিতে।
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              to="/shop"
              className="px-8 py-4 bg-neon-green text-dark-bg font-bold rounded-xl shadow-[0_0_20px_rgba(0,255,102,0.4)] hover:shadow-[0_0_30px_rgba(0,255,102,0.6)] hover:scale-105 transition-all flex items-center gap-2 group"
            >
              <Zap size={20} className="fill-current" />
              <span className="font-bengali">এখনই টপ-আপ করুন</span>
            </Link>
            <Link
              to="/faq"
              className="px-8 py-4 glass hover:bg-white/10 font-bold rounded-xl transition-all border-white/20 flex items-center gap-2"
            >
              <Shield size={20} className="text-gray-400" />
              <span className="font-bengali">কিভাবে কিনবেন?</span>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative hidden md:block"
        >
          <div className="relative z-10 animate-float">
            <img 
              src="https://supercell.com/images/84a8649842f1f4c71856/clashofclans_keyart.jpg" 
              alt="COC Hero" 
              className="rounded-3xl shadow-2xl border-2 border-white/10"
            />
            {/* Overlay Badges */}
            <div className="absolute -top-6 -right-6 glass p-4 rounded-2xl border-neon-orange/50 shadow-[0_0_15px_rgba(255,153,0,0.3)] rotate-12">
              <span className="text-neon-orange font-display font-bold text-xl">20% OFF</span>
            </div>
          </div>
          
          {/* Glass Card Shadow */}
          <div className="absolute -bottom-10 -left-10 w-full h-full bg-neon-green/10 -z-10 rounded-3xl blur-2xl"></div>
        </motion.div>
      </div>
    </section>
  );
}
