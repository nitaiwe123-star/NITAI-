import { useState } from 'react';
import { ChevronDown, HelpCircle, MessageSquare, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const FAQS = [
  {
    q: 'কিভাবে গোল্ড পাস কিনব?',
    a: 'খুবই সহজ! প্রথমে শপ থেকে গোল্ড পাস সিলেক্ট করুন, আপনার প্লেয়ার ট্যাগ দিন, এবং বিকাশ বা নগদে পেমেন্ট করে ট্রানজ্যাকশন আইডি সাবমিট করুন। ১-৫ মিনিটের মধ্যে আপনার আইডিতে গোল্ড পাস চলে যাবে।'
  },
  {
    q: 'ডেলিভারি দিতে কতক্ষণ সময় লাগে?',
    a: 'সাধারণত আমরা ১-৫ মিনিটের মধ্যে ডেলিভারি দিয়ে থাকি। তবে কারিগরি সমস্যার কারণে কখনো ১০-১৫ মিনিট সময় লাগতে পারে।'
  },
  {
    q: 'পেমেন্ট মেথড কি কি আছে?',
    a: 'আমরা আপাতত বিকাশ (bKash), নগদ (Nagad) এবং রকেট (Rocket) সাপোর্ট করছি।'
  },
  {
    q: 'আমার আইডি হ্যাক হওয়ার সম্ভাবনা আছে কি?',
    a: 'একেবারেই না। আমরা শুধু আপনার প্লেয়ার ট্যাগ (#PlayerTag) ব্যবহার করি। কোনো পাসওয়ার্ড বা সেনসিটিভ তথ্যের প্রয়োজন নেই, তাই আপনার আইডি একদম নিরাপদ।'
  },
  {
    q: 'অর্ডার করার পর ট্রানজ্যাকশন আইডি ভুল দিলে কি হবে?',
    a: 'যদি ভুলবশত ভুল ট্রানজ্যাকশন আইডি দেন, তবে দ্রুত আমাদের ফেসবুক পেজ বা হোয়াটসঅ্যাপ সাপোর্টে যোগাযোগ করুন। আমরা ম্যানুয়ালি চেক করে আপনার অর্ডার কনফার্ম করব।'
  }
];

export default function FAQ() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-3xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-neon-green/20 rounded-2xl mx-auto flex items-center justify-center text-neon-green border border-neon-green/30">
            <HelpCircle size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-black tracking-tighter uppercase">Common <span className="text-neon-green">Questions</span></h1>
          <p className="font-bengali text-gray-400 text-lg">আপনার মনে থাকা সাধারণ প্রশ্নের উত্তরগুলো এখানে পাবেন</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div key={i} className={`glass rounded-2xl overflow-hidden transition-all ${active === i ? 'border-neon-green/30 ring-1 ring-neon-green/20' : 'border-white/5'}`}>
              <button
                onClick={() => setActive(active === i ? null : i)}
                className="w-full p-6 flex items-center justify-between text-left group"
              >
                <div className="flex gap-4">
                   <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-display font-bold text-xs ${active === i ? 'bg-neon-green text-dark-bg' : 'bg-white/5 text-gray-500'}`}>
                      {i + 1}
                   </div>
                   <span className={`font-bengali font-bold text-lg transition-colors ${active === i ? 'text-neon-green' : 'text-gray-200'}`}>
                    {faq.q}
                   </span>
                </div>
                <ChevronDown size={20} className={`text-gray-500 transition-transform duration-300 ${active === i ? 'rotate-180 text-neon-green' : ''}`} />
              </button>
              
              <AnimatePresence>
                {active === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 border-t border-white/5 font-bengali text-gray-400 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Support Banner */}
        <div className="glass p-8 rounded-3xl border-neon-orange/20 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
           <div className="absolute top-0 left-0 w-1 h-full bg-neon-orange"></div>
           <div className="space-y-2">
             <h3 className="font-bengali font-bold text-xl">আপনার কি আরও কিছু জানার আছে?</h3>
             <p className="font-bengali text-sm text-gray-400">আমাদের সাপোর্ট টিম ২ ঘন্টার মধ্যে উত্তর দিয়ে থাকে।</p>
           </div>
           <div className="flex gap-4">
              <button className="px-6 py-3 bg-neon-orange text-dark-bg font-bold rounded-xl flex items-center gap-2 font-bengali hover:scale-105 transition-all">
                <MessageSquare size={18} />
                লাইভ চ্যাট
              </button>
              <button className="px-6 py-3 glass rounded-xl flex items-center gap-2 font-bengali hover:bg-white/10 transition-all">
                <Zap size={18} />
                হোয়াটসঅ্যাপ
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
