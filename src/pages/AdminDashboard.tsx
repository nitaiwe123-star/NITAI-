import { useState } from 'react';
import { LayoutDashboard, Package, Users, ShoppingCart, BarChart3, Settings, Bell, Search, CheckCircle, XCircle, Clock, TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 2000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 1890 },
  { name: 'Sat', sales: 2390 },
  { name: 'Sun', sales: 3490 },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const stats = [
    { label: 'Total Revenue', value: '৳১,২৪,৫০০', change: '+১২.৫%', icon: TrendingUp, color: 'text-neon-green' },
    { label: 'Total Orders', value: '৪৮২', change: '+৮.২%', icon: Package, color: 'text-neon-orange' },
    { label: 'Active Users', value: '১,২৯০', change: '-২.১%', icon: Users, color: 'text-blue-500' },
    { label: 'Conversion Rate', value: '৪.৮%', change: '+১.৪%', icon: BarChart3, color: 'text-purple-500' },
  ];

  return (
    <div className="flex min-h-screen bg-black">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 p-6 space-y-8 hidden lg:block">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-neon-green rounded-xl flex items-center justify-center font-display font-black text-dark-bg text-xl shadow-[0_0_15px_rgba(0,255,102,0.3)]">C</div>
          <span className="font-display font-bold text-lg">ADMIN <span className="text-neon-green">PANEL</span></span>
        </div>

        <nav className="space-y-2">
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'ড্যাশবোর্ড', eng: 'Dashboard' },
            { id: 'orders', icon: ShoppingCart, label: 'অর্ডার লিস্ট', eng: 'Orders' },
            { id: 'products', icon: Package, label: 'প্রোডাক্টস', eng: 'Products' },
            { id: 'users', icon: Users, label: 'কাস্টমার', eng: 'Customers' },
            { id: 'analytics', icon: BarChart3, label: 'নিউজলেটার', eng: 'Newsletter' },
            { id: 'settings', icon: Settings, label: 'সেটিংস', eng: 'Settings' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 p-4 rounded-xl transition-all font-bengali text-sm ${
                activeTab === item.id ? 'bg-neon-green text-dark-bg font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8 space-y-8 overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center">
           <h1 className="text-3xl font-display font-black tracking-tight uppercase">Admin <span className="text-neon-green">Overview</span></h1>
           <div className="flex items-center gap-4">
              <div className="relative group">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="text" placeholder="Search data..." className="glass pl-12 pr-4 py-2 rounded-xl text-sm focus:outline-none focus:border-neon-green w-64" />
              </div>
              <button className="p-2 glass rounded-xl relative"><Bell size={20} /><span className="absolute top-0 right-0 w-2 h-2 bg-neon-orange rounded-full animate-pulse"></span></button>
              <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20"></div>
           </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="glass p-6 rounded-2xl border-white/5 space-y-4 group hover:border-neon-green/30 transition-all">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-display font-bold uppercase tracking-widest text-gray-500">{stat.label}</span>
                <div className={`p-2 rounded-lg bg-white/5 ${stat.color}`}><stat.icon size={18} /></div>
              </div>
              <div className="flex items-end justify-between">
                <div className="text-3xl font-display font-black">{stat.value}</div>
                <div className={`text-[10px] font-display font-bold px-2 py-0.5 rounded-full ${stat.change.startsWith('+') ? 'bg-neon-green/10 text-neon-green' : 'bg-red-500/10 text-red-500'}`}>
                  {stat.change}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           <div className="lg:col-span-2 glass p-8 rounded-3xl border-white/5 space-y-6">
              <div className="flex justify-between items-center">
                 <h3 className="font-display font-bold text-sm uppercase tracking-widest text-gray-400">Sales Analytics</h3>
                 <select className="bg-transparent border-none text-xs font-display font-bold tracking-widest text-neon-green outline-none">
                   <option>WEEKLY</option>
                   <option>MONTHLY</option>
                 </select>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00ff66" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#00ff66" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis dataKey="name" stroke="#666" fontSize={10} axisLine={false} tickLine={false} />
                    <YAxis stroke="#666" fontSize={10} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', fontSize: '10px' }} />
                    <Area type="monotone" dataKey="sales" stroke="#00ff66" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
           </div>

           <div className="glass p-8 rounded-3xl border-white/5 space-y-6">
              <h3 className="font-display font-bold text-sm uppercase tracking-widest text-gray-400">Order Status</h3>
              <div className="space-y-6">
                 {[
                   { label: 'Completed', value: 342, color: 'bg-neon-green' },
                   { label: 'Pending', value: 84, color: 'bg-neon-orange' },
                   { label: 'Canceled', value: 56, color: 'bg-red-500' },
                 ].map((item, i) => (
                   <div key={i} className="space-y-2">
                      <div className="flex justify-between text-xs font-display font-bold uppercase tracking-wider">
                         <span>{item.label}</span>
                         <span>{item.value}</span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                         <div className={`h-full ${item.color}`} style={{ width: `${(item.value / 482) * 100}%` }}></div>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Recent Orders Table */}
        <div className="glass rounded-[2rem] border-white/5 overflow-hidden">
          <div className="p-6 border-b border-white/5 flex justify-between items-center">
            <h3 className="font-display font-black text-lg">PENDING <span className="text-neon-orange">VERIFICATION</span></h3>
            <button className="text-[10px] font-display font-bold uppercase tracking-widest text-neon-green hover:underline">View All Orders</button>
          </div>
          <table className="w-full text-left font-bengali">
             <thead className="bg-white/5 text-[10px] font-display font-bold uppercase tracking-widest text-gray-500">
               <tr>
                 <th className="p-6">Order ID</th>
                 <th className="p-6">User / Player Tag</th>
                 <th className="p-6">Product</th>
                 <th className="p-6">TxID / Method</th>
                 <th className="p-6">Amount</th>
                 <th className="p-6 text-center">Action</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-white/5 text-sm">
               {[
                 { id: '#GP-1029', user: 'Sakib (#98LJ9)', product: 'Gold Pass', txid: '8JK98Y (bKash)', amount: '৳৫৯৯' },
                 { id: '#EV-8822', user: 'Rahat (#LL092)', product: 'Event Pass', txid: '9YLL82 (Nagad)', amount: '৳৩৯০' },
               ].map((order, i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-6 font-display font-bold text-xs">{order.id}</td>
                  <td className="p-6">{order.user}</td>
                  <td className="p-6">{order.product}</td>
                  <td className="p-6 font-display text-xs text-gray-500 underline">{order.txid}</td>
                  <td className="p-6 font-display font-black text-neon-green">{order.amount}</td>
                  <td className="p-6">
                    <div className="flex justify-center gap-2">
                      <button className="p-2 bg-neon-green/10 text-neon-green rounded-lg hover:bg-neon-green hover:text-dark-bg transition-all"><CheckCircle size={16} /></button>
                      <button className="p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all"><XCircle size={16} /></button>
                      <button className="p-2 glass text-gray-400 rounded-lg hover:text-white transition-all"><Clock size={16} /></button>
                    </div>
                  </td>
                </tr>
               ))}
             </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
