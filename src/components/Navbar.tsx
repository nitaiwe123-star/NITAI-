import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, Search, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { name: 'হোম', path: '/' },
    { name: 'শপ', path: '/shop' },
    { name: 'FAQ', path: '/faq' },
    { name: 'ড্যাশবোর্ড', path: '/dashboard' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-neon-green rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,255,102,0.5)] group-hover:scale-110 transition-transform">
            <span className="font-display font-bold text-dark-bg text-xl">C</span>
          </div>
          <span className="font-display font-bold text-xl tracking-tighter hidden sm:block">
            COC SHOP <span className="text-neon-green">BD</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-bengali font-medium transition-colors hover:text-neon-green ${
                location.pathname === link.path ? 'text-neon-green' : 'text-gray-300'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors relative">
            <Search size={20} />
          </button>
          <Link to="/checkout" className="p-2 hover:bg-white/10 rounded-full transition-colors relative">
            <ShoppingCart size={20} />
            <span className="absolute -top-1 -right-1 bg-neon-orange text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-dark-bg">
              0
            </span>
          </Link>
          <Link
            to="/login"
            className="hidden sm:flex items-center gap-2 px-4 py-2 bg-neon-green hover:bg-neon-green/90 text-dark-bg font-bold rounded-lg transition-all shadow-[0_0_10px_rgba(0,255,102,0.3)] hover:shadow-[0_0_20px_rgba(0,255,102,0.5)]"
          >
            <User size={18} />
            <span className="font-bengali">লগইন</span>
          </Link>
          <button className="md:hidden p-2 hover:bg-white/10 rounded-full">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
