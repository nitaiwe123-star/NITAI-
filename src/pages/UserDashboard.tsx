import { useState } from 'react';
import { LayoutDashboard, ShoppingBag, History, Wallet, UserCircle, Settings, LogOut, ChevronRight, Package, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const orders = [
    { id: '#GP-8921', item: 'Gold Pass', status: 'Delivered', price: '599', date: '12 May, 2026' },
    { id: '#EV-2211', item: 'Event Pass', status: 'Pending', price: '390', date: '10 May, 2026' },
  ];

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="lg:w-1/4 space-y-6">
          <div className="glass p-6 rounded-[2rem] border-white/5 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-neon-green/20 border-2 border-neon-green flex items-center justify-center text-neon-green">
                <UserCircle size={40} />
              </div>
              <div>
                <h3 className="font-bengali font-bold">ইউজার নেম</h3>
                <p className="text-xs text-gray-500 lowercase">user@gmail.com</p>
              </div>
            </div>

            <nav className="space-y-2">
              {[
                { id: 'overview', icon: LayoutDashboard, label: 'ওভারভিউ', eng: 'Overview' },
                { id: 'orders', icon: Package, label: 'আমার অর্ডার', eng: 'My Orders' },
                { id: 'wallet', icon: Wallet, label: 'ওয়ালেট', eng: 'Wallet' },
                { id: 'settings', icon: Settings, label: 'সেটিংস', eng: 'Settings' },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                    activeTab === item.id ? 'bg-neon-green text-dark-bg font-bold' : 'hover:bg-white/5 text-gray-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={20} />
                    <span className="font-bengali">{item.label}</span>
                  </div>
                  <ChevronRight size={16} />
                </button>
              ))}
              <button className="w-full flex items-center gap-3 p-4 rounded-xl text-red-500 hover:bg-red-500/10 transition-all">
                <LogOut size={20} />
                <span className="font-bengali font-bold">লগ আউট</span>
              </button>
            </nav>
          </div>

          <div className="glass p-6 rounded-2xl border-white/5 bg-neon-orange/5 space-y-4">
             <div className="flex items-center gap-2 text-neon-orange">
                <Wallet size={20} />
                <h4 className="font-display font-bold uppercase tracking-widest text-xs text-neon-orange">Wallet Balance</h4>
             </div>
             <div className="text-3xl font-display font-black">৳০.০০</div>
             <button className="w-full py-2 bg-neon-orange/20 text-neon-orange border border-neon-orange/30 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-neon-orange hover:text-dark-bg transition-all">
               Add Money
             </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="lg:w-3/4 space-y-8">
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  { label: 'Total Spent', value: '৳৯৮৯', icon: ShoppingBag, color: 'text-neon-green' },
                  { label: 'Total Orders', value: '০২', icon: Package, color: 'text-neon-orange' },
                  { label: 'Pending Orders', value: '০১', icon: Loader2, color: 'text-gray-400', animate: true },
                ].map((stat, i) => (
                  <div key={i} className="glass p-6 rounded-2xl border-white/5 space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-display font-bold uppercase tracking-widest text-gray-500">{stat.label}</span>
                      <stat.icon size={20} className={`${stat.color} ${stat.animate ? 'animate-spin' : ''}`} />
                    </div>
                    <div className={`text-3xl font-display font-black ${stat.color}`}>{stat.value}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                 <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-display font-black tracking-tighter">RECENT <span className="text-neon-green">ORDERS</span></h3>
                    <button onClick={() => setActiveTab('orders')} className="text-xs text-gray-500 hover:text-neon-green font-display font-bold uppercase tracking-widest">View All</button>
                 </div>
                 
                 <div className="glass rounded-[2rem] overflow-hidden border-white/5 divide-y divide-white/5">
                   {orders.map((order, i) => (
                     <div key={i} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                       <div className="flex items-center gap-4">
                         <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center font-display font-bold text-neon-green">{order.item[0]}</div>
                         <div>
                           <h4 className="font-bengali font-bold">{order.item}</h4>
                           <p className="font-display text-[10px] font-bold text-gray-600 uppercase tracking-widest">{order.id} • {order.date}</p>
                         </div>
                       </div>
                       <div className="flex items-center justify-between sm:gap-12">
                         <span className="font-display font-black text-lg">৳{order.price}</span>
                         <span className={`px-4 py-1 rounded-full text-[10px] font-display font-black uppercase tracking-widest ${
                           order.status === 'Delivered' ? 'bg-neon-green/10 text-neon-green' : 'bg-neon-orange/10 text-neon-orange'
                         }`}>
                           {order.status}
                         </span>
                       </div>
                     </div>
                   ))}
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
             <div className="glass p-12 rounded-[2rem] text-center space-y-4">
                <Package size={48} className="mx-auto text-gray-700" />
                <h3 className="font-display font-black text-2xl uppercase tracking-tighter text-gray-500">History is Empty</h3>
                <p className="font-bengali text-gray-600 max-w-sm mx-auto">আপনি এখনও কোনো অর্ডার করেননি। আমাদের শপ পেজে গিয়ে আপনার প্রথম অর্ডারটি করুন।</p>
                <Link to="/shop" className="inline-block px-8 py-3 bg-neon-green text-dark-bg font-bold rounded-xl font-bengali mt-4">শপে যান</Link>
             </div>
          )}
        </main>
      </div>
    </div>
  );
}
