import React, { useEffect, useState } from 'react';
import { REVIEWS } from '../constants';
import { Star, Quote, ArrowRight } from 'lucide-react';

const ReviewsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-rotate reviews
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % REVIEWS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="reviews" className="py-20 bg-gradient-to-b from-ohana-dark to-black relative overflow-hidden">
       {/* Background accent */}
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-ohana-aqua/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 bg-yellow-400/10 px-4 py-2 rounded-full border border-yellow-400/20">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={16} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="font-bold text-yellow-400 text-sm">5.0 Star Rating on Google</span>
          </div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">Loved by Locals</h2>
          <p className="text-slate-400">See why families across Hawaiʻi trust us with their biggest investment.</p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-700 ease-in-out" 
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {REVIEWS.map((review) => (
                <div key={review.id} className="w-full flex-shrink-0 px-4">
                  <div className="bg-ohana-card border border-slate-800 p-8 md:p-12 rounded-3xl relative mx-auto max-w-2xl shadow-2xl">
                    <Quote className="absolute top-6 left-6 text-ohana-purple/20 w-12 h-12 md:w-16 md:h-16 transform -scale-x-100" />
                    
                    <div className="relative z-10 text-center">
                      <p className="text-lg md:text-xl text-slate-200 leading-relaxed italic mb-8">
                        "{review.text}"
                      </p>
                      
                      <div className="flex flex-col items-center">
                        <div className="font-bold text-white text-lg">{review.name}</div>
                        <div className="text-sm text-ohana-aqua">{review.date}</div>
                        <div className="flex gap-1 mt-2">
                           {[...Array(review.rating)].map((_, i) => (
                             <Star key={i} size={14} className="text-yellow-500 fill-yellow-500" />
                           ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-3 mt-8">
            {REVIEWS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === activeIndex ? 'bg-ohana-aqua w-8' : 'bg-slate-700 hover:bg-slate-600'}`}
                aria-label={`Go to review ${idx + 1}`}
              />
            ))}
          </div>
        </div>
        
        <div className="text-center mt-12">
           <a 
             href="https://maps.app.goo.gl/3qQ9syTEN56Ydwuy9" 
             target="_blank" 
             rel="noreferrer"
             className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors border-b border-transparent hover:border-white pb-1"
           >
             Read all reviews on Google Maps <ArrowRight size={16} />
           </a>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;