import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

const REVIEWS = [
  {
    name: 'তানভীর আহমেদ',
    role: 'Pro Gamer',
    text: 'খুবই ফাস্ট সার্ভিস! আমি মাত্র ১ মিনিটে গোল্ড পাস পেয়েছি। ধন্যবাদ COC Shop BD!',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=tanvir',
  },
  {
    name: 'রাহাত হোসাইন',
    role: 'COC Clan Leader',
    text: 'তাদের পেমেন্ট সিস্টেম অনেক সহজ। বিকাশ দিয়ে পেমেন্ট করে খুব সহজেই জেমস কিনলাম।',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=rahat',
  },
  {
    name: 'সাকিব আল হাসান',
    role: 'Casual Player',
    text: 'ট্রাস্টেড সোর্স। আমার আইডি এখন সেফ। গোল্ড পাস কিনতে কোনো ঝামেলাই হয়নি।',
    rating: 4,
    avatar: 'https://i.pravatar.cc/150?u=sakib',
  },
];

export default function Testimonials() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-display font-black tracking-tighter">WHAT <span className="text-neon-green">PLAYERS</span> SAY</h2>
        <p className="font-bengali text-gray-400 mt-2">আমাদের গ্রাহকদের বিশ্বস্ত মতামত</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {REVIEWS.map((review, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass p-8 rounded-3xl relative"
          >
            <Quote className="absolute top-4 right-4 text-white/5 w-12 h-12" />
            
            <div className="flex gap-1 mb-4">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} size={14} className="text-neon-orange fill-current" />
              ))}
            </div>

            <p className="font-bengali text-gray-300 mb-6 italic">"{review.text}"</p>

            <div className="flex items-center gap-4">
              <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full border-2 border-neon-green/30" />
              <div>
                <h4 className="font-bengali font-bold text-sm">{review.name}</h4>
                <p className="text-[10px] font-display text-gray-500 uppercase tracking-wider">{review.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
