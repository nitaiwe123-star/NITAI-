import { useState } from 'react';
import { CreditCard, Smartphone, CheckCircle, Info, Send, Camera, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Checkout() {
  const [method, setMethod] = useState<'bkash' | 'nagad' | 'rocket' | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const cart = [
    { name: 'Gold Pass', price: 599, qty: 1 },
  ];
  const subtotal = 599;
  const platformFee = 10;
  const total = subtotal + platformFee;

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="container mx-auto px-4 py-24 text-center space-y-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-neon-green rounded-full mx-auto flex items-center justify-center text-dark-bg shadow-[0_0_30px_rgba(0,255,102,0.5)]"
        >
          <CheckCircle size={48} />
        </motion.div>
        <div className="space-y-4">
          <h1 className="text-4xl font-display font-black tracking-tighter">ORDER <span className="text-neon-green">PLACED!</span></h1>
          <p className="font-bengali text-gray-400 text-lg max-w-md mx-auto">
            আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে। এটি ভেরিফাই হওয়ার পর ১-৫ মিনিটের মধ্যে ডেলিভারি হবে।
          </p>
        </div>
        <div className="flex justify-center gap-4 pt-8">
          <button className="px-8 py-3 bg-neon-green text-dark-bg font-bold rounded-xl font-bengali">অর্ডার ট্র্যাক করুন</button>
          <button className="px-8 py-3 glass rounded-xl font-bengali">হোমে ফিরে যান</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left: Form */}
        <div className="lg:col-span-2 space-y-8">
          {/* Section 1: Review Items */}
          <section className="space-y-6">
            <h2 className="text-2xl font-display font-black flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-neon-green flex items-center justify-center text-dark-bg text-sm">1</span>
              ORDER SUMMARY
            </h2>
            <div className="glass rounded-2xl overflow-hidden divide-y divide-white/5">
              {cart.map((item, i) => (
                <div key={i} className="p-6 flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center text-neon-green font-display font-bold">GP</div>
                    <div>
                      <h4 className="font-bengali font-bold">{item.name}</h4>
                      <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                    </div>
                  </div>
                  <span className="font-display font-bold text-neon-green">৳{item.price}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2: Player Info */}
          <section className="space-y-6">
            <h2 className="text-2xl font-display font-black flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-neon-green flex items-center justify-center text-dark-bg text-sm">2</span>
              PLAYER DETAILS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-display font-bold text-gray-400 ml-1 uppercase">Player Tag (#)</label>
                <input type="text" placeholder="#89LY0U2G" className="w-full glass px-4 py-4 rounded-xl focus:outline-none focus:border-neon-green transition-all uppercase font-display" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-display font-bold text-gray-400 ml-1 uppercase">Phone Number</label>
                <input type="text" placeholder="017XXXXXXXX" className="w-full glass px-4 py-4 rounded-xl focus:outline-none focus:border-neon-green transition-all font-display" />
              </div>
            </div>
          </section>

          {/* Section 3: Payment */}
          <section className="space-y-6">
            <h2 className="text-2xl font-display font-black flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-neon-green flex items-center justify-center text-dark-bg text-sm">3</span>
              PAYMENT METHOD
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { id: 'bkash', name: 'bKash', color: 'bg-[#D12053]' },
                { id: 'nagad', name: 'Nagad', color: 'bg-[#F7941D]' },
                { id: 'rocket', name: 'Rocket', color: 'bg-[#8C3494]' },
              ].map(m => (
                <button
                  key={m.id}
                  onClick={() => setMethod(m.id as any)}
                  className={`relative p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${
                    method === m.id ? 'border-neon-green bg-neon-green/5' : 'border-white/5 bg-white/5 grayscale opacity-60 hover:opacity-100 hover:grayscale-0'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl ${m.color} flex items-center justify-center text-white font-bold`}>{m.name[0]}</div>
                  <span className="font-display font-bold text-xs uppercase tracking-widest">{m.name}</span>
                </button>
              ))}
            </div>

            <AnimatePresence>
              {method && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="glass p-8 rounded-2xl mt-4 border-neon-green/30 space-y-6">
                    <div className="flex items-start gap-4 p-4 bg-neon-green/10 rounded-xl border border-neon-green/20">
                      <Info className="text-neon-green flex-shrink-0" size={20} />
                      <div className="font-bengali text-sm text-gray-300">
                        ১. নিচে দেওয়া {method} নাম্বারে <strong>৳{total}</strong> সেন্ড মানি করুন। <br />
                        ২. সেন্ড মানি করার পর ট্রানজ্যাকশন আইডি নিচের বক্সে দিন।
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-2 py-4 border-y border-white/5">
                      <span className="text-xs font-display font-bold text-gray-500 uppercase tracking-widest">SEND MONEY TO</span>
                      <div className="text-3xl font-display font-black text-neon-green select-all tracking-wider">01700-000000</div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-xs font-display font-bold text-gray-400 ml-1 uppercase">Transaction ID</label>
                        <input type="text" placeholder="TrxID (e.g. 5K89LJ98)" className="w-full glass px-4 py-4 rounded-xl focus:outline-none focus:border-neon-green transition-all font-display uppercase" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-display font-bold text-gray-400 ml-1 uppercase">Payment Screenshot (Optional)</label>
                        <div className="w-full h-32 glass border-dashed border-2 border-white/10 rounded-xl flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:border-neon-green/50 transition-all">
                          <Camera size={24} className="mb-2" />
                          <span className="font-bengali text-xs">ক্লিক করে ছবি আপলোড করুন</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>

        {/* Right: Summary Card */}
        <div className="space-y-6">
          <div className="glass p-8 rounded-[2rem] border-white/10 sticky top-24">
            <h3 className="text-xl font-display font-black mb-8">TOTAL PAYABLE</h3>
            
            <div className="space-y-4 font-display text-sm font-bold text-gray-400">
              <div className="flex justify-between">
                <span>SUBTOTAL</span>
                <span className="text-white">৳{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>FEE</span>
                <span className="text-neon-orange">৳{platformFee}</span>
              </div>
              <div className="border-t border-white/5 pt-4 flex justify-between text-lg">
                <span className="text-neon-green">TOTAL</span>
                <span className="text-neon-green font-black">৳{total}</span>
              </div>
            </div>

            <button
              onClick={handleOrder}
              disabled={!method}
              className="w-full h-16 bg-neon-green text-dark-bg font-bold rounded-2xl flex items-center justify-center gap-3 mt-10 hover:scale-[1.02] transition-all shadow-[0_0_20px_rgba(0,255,102,0.3)] disabled:opacity-50 disabled:grayscale"
            >
              <CheckCircle size={20} />
              <span className="font-bengali text-lg uppercase">অর্ডার কনফার্ম করুন</span>
            </button>

            <div className="flex items-center gap-2 text-gray-500 text-[10px] font-display font-bold uppercase mt-6 justify-center tracking-widest">
              <ShieldCheck size={14} />
              <span>Secured Checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
