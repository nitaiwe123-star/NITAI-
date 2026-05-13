export default function Privacy() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="glass p-8 md:p-12 rounded-[2.5rem] border-white/5 space-y-8 font-bengali">
        <h1 className="text-4xl font-display font-black tracking-tighter uppercase text-neon-orange">Privacy <span className="text-white">Policy</span></h1>
        
        <p className="text-gray-400 leading-relaxed">
          আপনার তথ্যের গোপনীয়তা রক্ষা করা আমাদের প্রধান দায়িত্ব। আমরা আপনার কোনো সেনসিটিভ তথ্য (যেমন পাসওয়ার্ড) সংগ্রহ করি না।
        </p>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-200">তথ্য সংগ্রহ</h2>
          <p className="text-gray-400 leading-relaxed">
            আমরা শুধুমাত্র আপনার ইউজারনেম, ইমেইল এবং প্লেয়ার ট্যাগ সংগ্রহ করি যাতে আমরা অর্ডারটি সফলভাবে সম্পন্ন করতে পারি।
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-200">তৃতীয় পক্ষ</h2>
          <p className="text-gray-400 leading-relaxed">
            আমরা আপনার কোনো ব্যক্তিগত তথ্য কোনো ৩য় পক্ষের কাছে বিক্রি বা শেয়ার করি না। সকল তথ্য আমাদের সিস্টেমে এনক্রিপ্টেড অবস্থায় থাকে।
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-200">নিরাপত্তা</h2>
          <p className="text-gray-400 leading-relaxed">
            আপনার সকল ডাটা Firebase Security Rules এর মাধ্যমে সংরক্ষিত থাকে, যা লেটেস্ট সিকিউরিটি স্ট্যান্ডার্ড নিশ্চিত করে।
          </p>
        </section>
      </div>
    </div>
  );
}
