import { useState } from 'react';
import { Mail, Lock, LogIn, Github, Chrome, ArrowRight, UserPlus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Firebase auth will go here
    window.location.href = '/dashboard';
  };

  return (
    <div className="container mx-auto px-4 min-h-[80vh] flex items-center justify-center py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md space-y-8"
      >
        <div className="text-center space-y-2">
          <Link to="/" className="inline-block mb-4">
             <div className="w-16 h-16 bg-neon-green rounded-2xl mx-auto flex items-center justify-center text-dark-bg font-display font-black text-3xl shadow-[0_0_20px_rgba(0,255,102,0.5)]">C</div>
          </Link>
          <h1 className="text-3xl font-display font-black tracking-tighter uppercase">Welcome <span className="text-neon-green">Back</span></h1>
          <p className="font-bengali text-gray-400">আপনার একাউন্টে লগইন করুন</p>
        </div>

        <div className="glass p-8 rounded-[2rem] border-white/5 space-y-6">
          <form className="space-y-4" onSubmit={handleLogin}>
            <div className="space-y-2 text-left">
              <label className="text-[10px] font-display font-bold text-gray-500 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-neon-green transition-colors" size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full glass pl-12 pr-4 py-4 rounded-xl focus:outline-none focus:border-neon-green transition-all font-display text-sm" 
                  placeholder="name@gmail.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2 text-left">
              <label className="text-[10px] font-display font-bold text-gray-500 uppercase tracking-widest ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-neon-green transition-colors" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full glass pl-12 pr-4 py-4 rounded-xl focus:outline-none focus:border-neon-green transition-all font-display text-sm" 
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-white/10 bg-white/5 accent-neon-green" />
                <span className="font-bengali text-xs text-gray-500">আমাকে মনে রাখুন</span>
              </label>
              <button type="button" className="font-bengali text-xs text-neon-green hover:underline">পাসওয়ার্ড ভুলে গেছেন?</button>
            </div>

            <button 
              type="submit"
              className="w-full h-14 bg-neon-green text-dark-bg font-bold rounded-xl flex items-center justify-center gap-2 mt-4 hover:scale-[1.02] transition-all shadow-[0_0_20px_rgba(0,255,102,0.3)]"
            >
              <LogIn size={20} />
              <span className="font-bengali font-bold text-lg">লগইন করুন</span>
            </button>
          </form>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
            <div className="relative flex justify-center text-[10px] font-display font-bold uppercase tracking-[0.2em]"><span className="bg-dark-bg px-4 text-gray-600">OR CONTINUE WITH</span></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="h-12 glass rounded-xl flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
              <Chrome size={20} />
              <span className="font-display font-bold text-xs">GOOGLE</span>
            </button>
            <button className="h-12 glass rounded-xl flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
              <Github size={20} />
              <span className="font-display font-bold text-xs">GITHUB</span>
            </button>
          </div>
        </div>

        <p className="font-bengali text-center text-gray-500">
           দয়া করে আপনার একাউন্ট নেই? <Link to="/register" className="text-neon-green hover:underline font-bold">একাউন্ট তৈরি করুন</Link>
        </p>
      </motion.div>
    </div>
  );
}
