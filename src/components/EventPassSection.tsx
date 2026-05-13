import { motion } from 'motion/react';
import { Gift, Zap, Shield } from 'lucide-react';

export default function EventPassSection() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="relative glass rounded-[2.5rem] overflow-hidden p-8 md:p-16 border-neon-orange/20">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-neon-orange/10 blur-[80px]"></div>

        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neon-orange/20 text-neon-orange rounded-full border border-neon-orange/30">
              <Gift size={16} />
              <span className="text-[10px] font-display font-bold uppercase tracking-wider">Special Promotion</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-display font-black leading-tight">
              নিয়ে নিন <span className="text-neon-orange">EVENT PASS</span> <br />
              সব থেকে কম দামে
            </h2>

            <p className="font-bengali text-gray-400 leading-relaxed">
              ইভেন্ট পাসের মাধ্যমে গেমের নতুন সব এক্সক্লুসিভ আইটেম আনলক করুন। আমরা দিচ্ছি সবচেয়ে ফাস্ট এবং ট্রাস্টেড সার্ভিস।
            </p>

            <ul className="space-y-4">
              {[
                '১ মিনিটের মধ্যে ডেলিভারি',
                '১০০% সেফ এবং অথেন্টিক',
                'সহজ পেমেন্ট মেথড (বিকাশ/নগদ)',
              ].map((text, i) => (
                <li key={i} className="flex items-center gap-3 font-bengali text-sm text-gray-300">
                  <div className="w-5 h-5 bg-neon-green/20 rounded-full flex items-center justify-center">
                    <Zap size={12} className="text-neon-green" />
                  </div>
                  {text}
                </li>
              ))}
            </ul>

            <button className="px-10 py-4 bg-neon-orange text-dark-bg font-bold rounded-xl shadow-[0_0_20px_rgba(255,153,0,0.3)] hover:scale-105 transition-all">
              অফারটি দেখুন
            </button>
          </div>

          <motion.div
            initial={{ rotate: -5, y: 20 }}
            whileInView={{ rotate: 0, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://supercell.com/images/a1b49842f1f4c71856/coc_eventpass_large.jpg" 
              alt="Event Pass" 
              className="rounded-3xl shadow-2xl skew-x-1"
            />
            {/* Float Badge */}
            <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl border-neon-green/30 animate-float">
              <div className="text-neon-green font-display font-black text-3xl">৳৩৯০</div>
              <div className="text-[10px] text-gray-500 font-display uppercase tracking-wider">Limited Price</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
