import React from 'react';
import { Phone, FileText, CheckCircle, ArrowRight, Map } from 'lucide-react';

const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="py-20 bg-ohana-card border-y border-slate-800 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-ohana-purple/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-ohana-aqua/5 rounded-full blur-3xl -ml-20 -mb-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-6">
            The Simple Path to <span className="text-ohana-aqua">"Yes"</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            We don't believe in "No." We believe in "Yes" or "Here is the plan to get to Yes."
            Here is how we get you into your new home in 3 simple steps.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          
          {/* Step 1 */}
          <div className="relative group">
            <div className="bg-ohana-dark border border-slate-800 rounded-3xl p-8 hover:border-ohana-aqua/50 transition-all duration-300 h-full hover:shadow-[0_0_20px_rgba(34,211,238,0.1)] hover:-translate-y-1">
              <div className="w-14 h-14 bg-ohana-aqua/10 rounded-2xl flex items-center justify-center text-ohana-aqua mb-6 group-hover:bg-ohana-aqua group-hover:text-ohana-dark transition-colors">
                <Phone size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">1. The Aloha Call</h3>
              <p className="text-slate-400 leading-relaxed">
                Schedule a quick 15-minute chat (Zoom or Phone). We discuss your goals, answer your burning questions, and explain the roadmap. No pressure, just clarity.
              </p>
            </div>
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 -right-6 w-8 h-0.5 bg-slate-800 z-0"></div>
          </div>

          {/* Step 2 */}
          <div className="relative group">
            <div className="bg-ohana-dark border border-slate-800 rounded-3xl p-8 hover:border-ohana-purple/50 transition-all duration-300 h-full hover:shadow-[0_0_20px_rgba(192,132,252,0.1)] hover:-translate-y-1">
              <div className="w-14 h-14 bg-ohana-purple/10 rounded-2xl flex items-center justify-center text-ohana-purple mb-6 group-hover:bg-ohana-purple group-hover:text-white transition-colors">
                <FileText size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">2. The Secure Portal</h3>
              <p className="text-slate-400 leading-relaxed">
                You'll get a custom checklist (Paystubs, ID, etc.) to upload to our secure portal. We verify everything upfront to ensure your numbers are rock solid.
              </p>
            </div>
             {/* Connector Line (Desktop) */}
             <div className="hidden md:block absolute top-1/2 -right-6 w-8 h-0.5 bg-slate-800 z-0"></div>
          </div>

          {/* Step 3 */}
          <div className="relative group">
            <div className="bg-ohana-dark border border-slate-800 rounded-3xl p-8 hover:border-ohana-pink/50 transition-all duration-300 h-full hover:shadow-[0_0_20px_rgba(244,114,182,0.1)] hover:-translate-y-1">
              <div className="w-14 h-14 bg-ohana-pink/10 rounded-2xl flex items-center justify-center text-ohana-pink mb-6 group-hover:bg-ohana-pink group-hover:text-white transition-colors">
                <CheckCircle size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">3. The Strategy Session</h3>
              <p className="text-slate-400 leading-relaxed">
                We meet for a Pre-Approval Consultation to review your buying power. You leave with a "Yes" letter or a clear A-B-C action plan to get there.
              </p>
            </div>
          </div>

        </div>

        {/* CTA Box */}
        <div className="bg-gradient-to-r from-ohana-purple/20 to-ohana-pink/20 rounded-3xl p-8 md:p-12 border border-ohana-purple/30 text-center relative overflow-hidden">
           <div className="relative z-10">
             <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Ready to start your journey?</h3>
             <p className="text-slate-300 mb-8 max-w-xl mx-auto">
               Whether you are buying your first home in Kapolei or investing in a condo in Waikiki, it all starts with one conversation.
             </p>
             <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <a 
                 href="https://calendly.com/" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="px-8 py-4 bg-ohana-aqua text-ohana-dark rounded-full font-bold text-lg hover:bg-cyan-300 transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
               >
                 Book 15-Min Intro Call <ArrowRight size={20} />
               </a>
               <a 
                 href="#faq"
                 className="px-8 py-4 bg-ohana-dark text-white border border-slate-700 rounded-full font-bold text-lg hover:border-ohana-purple transition-all flex items-center justify-center gap-2"
               >
                 Read FAQs
               </a>
             </div>
           </div>
        </div>

      </div>
    </section>
  );
};

export default ProcessSection;