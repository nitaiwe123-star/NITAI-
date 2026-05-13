import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, User, HelpCircle } from 'lucide-react';

export default function MobileNav() {
  const location = useLocation();

  const navItems = [
    { icon: Home, name: 'হোম', path: '/' },
    { icon: ShoppingBag, name: 'শপ', path: '/shop' },
    { icon: HelpCircle, name: 'FAQ', path: '/faq' },
    { icon: User, name: 'ইউজার', path: '/dashboard' },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass backdrop-blur-lg border-t border-white/10 px-6 py-3">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-1 transition-all ${
                isActive ? 'text-neon-green translate-y-[-4px]' : 'text-gray-400'
              }`}
            >
              <item.icon size={22} className={isActive ? 'drop-shadow-[0_0_5px_rgba(0,255,102,0.5)]' : ''} />
              <span className="text-[10px] font-bengali font-medium">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
