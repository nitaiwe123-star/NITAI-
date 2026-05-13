import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { chatWithAI } from '../services/gemini';
import ReactMarkdown from 'react-markdown';

type Message = {
  role: 'user' | 'model';
  parts: [{ text: string }];
};

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', parts: [{ text: userMessage }] }]);
    setIsLoading(true);

    try {
      const text = await chatWithAI(userMessage, messages);
      if (text) {
        setMessages(prev => [...prev, { role: 'model', parts: [{ text }] }]);
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'model', parts: [{ text: 'দুঃখিত, আমি এই মুহূর্তে উত্তর দিতে পারছি না। অনুগ্রহ করে আবার চেষ্টা করুন।' }] }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 left-6 md:bottom-6 md:left-6 z-40 bg-neon-green p-4 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center text-dark-bg"
      >
        <MessageSquare size={28} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 left-6 right-6 md:bottom-24 md:left-6 md:w-96 z-50 glass rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[500px]"
          >
            {/* Header */}
            <div className="bg-neon-green p-4 flex items-center justify-between text-dark-bg">
              <div className="flex items-center gap-2">
                <Bot size={24} />
                <span className="font-bengali font-bold">COC শপ অ্যাসিস্ট্যান্ট</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-black/10 p-1 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-grow overflow-y-auto p-4 space-y-4">
              {messages.length === 0 && (
                <div className="text-center py-10 text-gray-400 space-y-2">
                  <Bot size={40} className="mx-auto text-neon-green/50 mb-4" />
                  <p className="font-bengali">আমি আপনাকে কিভাবে সাহায্য করতে পারি?</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {['গেমস টপ-আপ', 'পেমেন্ট মেথড', 'অর্ডার ট্র্যাক'].map(chip => (
                      <button
                        key={chip}
                        onClick={() => setInput(chip)}
                        className="text-xs border border-white/10 px-3 py-1 rounded-full hover:bg-white/5 transition-colors"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] flex items-start gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`p-1.5 rounded-full ${msg.role === 'user' ? 'bg-neon-orange' : 'bg-neon-green'} text-dark-bg`}>
                      {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                    </div>
                    <div className={`p-3 rounded-2xl text-sm font-bengali ${
                      msg.role === 'user' 
                        ? 'bg-neon-orange/20 text-white rounded-tr-none' 
                        : 'bg-white/10 text-gray-200 rounded-tl-none'
                    }`}>
                      <ReactMarkdown>{msg.parts[0].text}</ReactMarkdown>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-start gap-2">
                    <div className="p-1.5 rounded-full bg-neon-green text-dark-bg">
                      <Loader2 size={14} className="animate-spin" />
                    </div>
                    <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none">
                      <div className="flex gap-1">
                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="আপনার প্রশ্ন লিখুন..."
                className="flex-grow bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-green transition-colors font-bengali"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="bg-neon-green text-dark-bg p-2 rounded-lg hover:bg-neon-green/90 disabled:opacity-50 transition-colors"
              >
                <Send size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
