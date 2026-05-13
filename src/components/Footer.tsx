import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black/50 border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo & About */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-neon-green rounded flex items-center justify-center font-display font-bold text-dark-bg">C</div>
              <span className="font-display font-bold text-lg">COC SHOP <span className="text-neon-green">BD</span></span>
            </Link>
            <p className="font-bengali text-sm text-gray-400 leading-relaxed">
              বাংলাদেশের সবচেয়ে নির্ভরযোগ্য ক্ল্যাশ অফ ক্ল্যানস টপ-আপ প্ল্যাটফর্ম। আমরা দিচ্ছি দ্রুত ডেলিভারি এবং ২৪/৭ সাপোর্ট।
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 glass rounded-full flex items-center justify-center text-gray-400 hover:text-neon-green hover:border-neon-green/50 transition-all">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Useful Links */}
          <div className="space-y-6">
            <h4 className="font-display font-bold text-sm uppercase tracking-widest text-neon-green">Links</h4>
            <ul className="space-y-3 font-bengali text-sm text-gray-400">
              <li><Link to="/shop" className="hover:text-white transition-colors">শপ</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">কিভাবে কিনবেন?</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">শর্তাবলী</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">গোপনীয়তা নীতি</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-6">
            <h4 className="font-display font-bold text-sm uppercase tracking-widest text-neon-green">Support</h4>
            <ul className="space-y-3 font-bengali text-sm text-gray-400">
              <li>অর্ডার ট্র্যাকিং</li>
              <li>পেমেন্ট মেথড</li>
              <li>হেল্প সেন্টার</li>
              <li>সরাসরি যোগাযোগ</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h4 className="font-display font-bold text-sm uppercase tracking-widest text-neon-green">Newsletter</h4>
            <p className="font-bengali text-xs text-gray-400">নতুন অফার এবং আপডেট পেতে সাবস্ক্রাইব করুন।</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="ইমেইল এড্রেস" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-xs focus:outline-none focus:border-neon-green flex-grow font-bengali"
              />
              <button className="bg-neon-green text-dark-bg p-2 rounded-lg hover:bg-neon-green/90 transition-all">
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center">
          <p className="text-[10px] font-display text-gray-500 uppercase tracking-widest">
            © 2026 COC SHOP BD. ALL RIGHTS RESERVED. DESIGNED BY <span className="text-neon-green">AI STUDIO</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
