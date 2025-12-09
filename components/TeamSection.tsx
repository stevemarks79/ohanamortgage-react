import React from 'react';
import { TEAM_MEMBERS } from '../constants';

const TeamSection: React.FC = () => {
  return (
    <section id="team" className="py-20 bg-ohana-dark border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">Meet Your ʻOhana</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Real people, real local experts. We're not a call center—we're your neighbors.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {TEAM_MEMBERS.map((member) => (
            <div key={member.id} className="group relative bg-ohana-card rounded-3xl p-6 transition-all hover:shadow-2xl hover:shadow-ohana-aqua/10 hover:-translate-y-1 border border-slate-800 hover:border-ohana-aqua/30 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                <div className="relative flex-shrink-0">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-ohana-dark shadow-md group-hover:border-ohana-aqua transition-colors bg-ohana-dark">
                    <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute bottom-0 right-0 bg-ohana-purple text-white p-1.5 rounded-full border-4 border-ohana-card">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                </div>
                
                <div className="text-center sm:text-left flex-1">
                  <h3 className="text-xl font-bold text-white group-hover:text-ohana-aqua transition-colors">{member.name}</h3>
                  <p className="text-ohana-pink font-medium text-sm mb-3 uppercase tracking-wider">{member.role}</p>
                  <p className="text-slate-400 text-sm leading-relaxed mb-2">{member.bio}</p>
                  {member.nmls && (
                    <p className="text-xs text-slate-500 font-mono group-hover:text-slate-300">{member.nmls}</p>
                  )}
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;