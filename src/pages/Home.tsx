import { motion } from 'motion/react';
import Hero from '../components/Hero';
import FeaturedProducts from '../components/FeaturedProducts';
import EventPassSection from '../components/EventPassSection';
import Testimonials from '../components/Testimonials';
import FlashSale from '../components/FlashSale';
import { ShieldCheck, Zap, Headphones, CreditCard } from 'lucide-react';

export default function Home() {
  const stats = [
    { icon: Zap, title: 'Instant Delivery', desc: 'অর্ডার করার সাথে সাথেই ডেলিভারি' },
    { icon: ShieldCheck, title: 'Secure Payment', desc: '১০০% নিরাপদ পেমেন্ট গেটওয়ে' },
    { icon: Headphones, title: '24/7 Support', desc: 'সবসময় আপনার পাশে আছি' },
    { icon: CreditCard, title: 'Top-Up Easy', desc: 'সহজেই টপ-আপ করুন আপনার গেমে' },
  ];

  return (
    <div className="space-y-16 pb-12">
      <Hero />
      
      {/* Stats Section */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-6 rounded-2xl flex items-center gap-4 hover:border-neon-green/30 transition-all group"
            >
              <div className="p-3 bg-neon-green/10 rounded-xl text-neon-green group-hover:bg-neon-green group-hover:text-dark-bg transition-all">
                <stat.icon size={24} />
              </div>
              <div>
                <h3 className="font-display font-semibold text-sm">{stat.title}</h3>
                <p className="font-bengali text-xs text-gray-400">{stat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <FeaturedProducts />
      <EventPassSection />
      <FlashSale />
      <Testimonials />

      {/* Trust Badges */}
      <section className="container mx-auto px-4 py-8 border-t border-white/5">
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all">
          <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/BKash_Logo.png" alt="bKash" className="h-8 object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/22/Nagad_Logo.png" alt="Nagad" className="h-8 object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/e/e9/Rocket_Logo.png" alt="Rocket" className="h-8 object-contain" />
        </div>
      </section>
    </div>
  );
}
