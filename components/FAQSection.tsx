import React, { useState } from 'react';
import { FAQS } from '../constants';
import { Plus, Minus, MessageCircle } from 'lucide-react';

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-ohana-dark relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 justify-center w-12 h-12 rounded-2xl bg-ohana-purple/10 text-ohana-purple mb-6">
            <MessageCircle size={24} />
          </div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-400">
            Smart answers to common mortgage questions. Optimized for clarity.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div 
              key={index} 
              className={`bg-ohana-card border rounded-2xl transition-all duration-300 overflow-hidden ${openIndex === index ? 'border-ohana-aqua shadow-[0_0_15px_rgba(34,211,238,0.1)]' : 'border-slate-800 hover:border-slate-700'}`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className={`font-bold text-lg ${openIndex === index ? 'text-ohana-aqua' : 'text-white'}`}>
                  {faq.question}
                </span>
                <div className={`p-1 rounded-full ${openIndex === index ? 'bg-ohana-aqua text-ohana-dark' : 'bg-slate-800 text-slate-400'}`}>
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-6 pt-0 text-slate-300 leading-relaxed border-t border-slate-800/50 mt-2">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-ohana-purple/10 to-ohana-pink/10 border border-ohana-purple/20 text-center">
          <p className="text-white font-medium mb-2">Have a question not listed here?</p>
          <a href="mailto:aloha@ohanamortgage.com" className="text-ohana-aqua font-bold hover:underline">
            Email us at aloha@ohanamortgage.com
          </a>
        </div>

      </div>
    </section>
  );
};

export default FAQSection;