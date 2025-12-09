import React from 'react';
import { YOUTUBE_VIDEOS } from '../constants';
import { Play } from 'lucide-react';

const KnowledgeBase: React.FC = () => {
  return (
    <section id="knowledge" className="py-20 bg-[#060b14] text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4 text-white">Knowledge Base</h2>
            <p className="text-slate-400 max-w-xl text-lg">
              Mortgages are complicated. We make them simple. Watch our latest breakdowns.
            </p>
          </div>
          <a href="#" className="text-ohana-aqua hover:text-cyan-200 font-bold flex items-center gap-2 transition-colors">
            View all videos →
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {YOUTUBE_VIDEOS.map((video) => (
            <div key={video.id} className="group cursor-pointer">
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 shadow-lg shadow-black border border-slate-800 group-hover:border-ohana-purple/50 transition-colors">
                <img 
                  src={video.thumbnail} 
                  alt={video.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100" 
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 bg-ohana-purple/90 rounded-full flex items-center justify-center pl-1 text-white shadow-xl transform transition-transform group-hover:scale-110 group-hover:bg-ohana-pink">
                    <Play fill="currentColor" size={24} />
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-slate-300">
                  {video.views} views
                </div>
              </div>
              <h3 className="font-bold text-lg leading-tight text-slate-200 group-hover:text-ohana-aqua transition-colors">
                {video.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KnowledgeBase;