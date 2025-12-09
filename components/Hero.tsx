import React, { useState, useEffect } from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';

const HERO_IMAGES = [
  "https://storage.googleapis.com/msgsndr/pu8w6RnWTzseSsdMoPnG/media/6933abb681eaa117e3cff41d.jpeg",
  "https://storage.googleapis.com/msgsndr/pu8w6RnWTzseSsdMoPnG/media/6933a9c7e6551c0f6ba8f09a.jpeg",
  "https://storage.googleapis.com/msgsndr/pu8w6RnWTzseSsdMoPnG/media/6933aaceec99b33077c0be0a.jpeg",
  "https://storage.googleapis.com/msgsndr/pu8w6RnWTzseSsdMoPnG/media/6933aa6fe0f0925da6ed393e.jpeg",
  "https://storage.googleapis.com/msgsndr/pu8w6RnWTzseSsdMoPnG/media/6933aa091d466e3afbfb0693.jpeg"
];

const Hero: React.FC = () => {
  const [locationText, setLocationText] = useState("Serving Hawaiʻi, CA, & WA");
  const [heroImage, setHeroImage] = useState(HERO_IMAGES[0]);

  useEffect(() => {
    // Randomize hero image on mount
    const randomIndex = Math.floor(Math.random() * HERO_IMAGES.length);
    setHeroImage(HERO_IMAGES[randomIndex]);

    // Simple fetch to free IP geolocation API to personalize the experience
    const checkLocation = async () => {
      try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        const state = data.region_code; // CA, WA, HI

        if (state === 'CA') {
          setLocationText("Serving our ʻOhana in California");
        } else if (state === 'WA') {
          setLocationText("Serving our ʻOhana in Washington");
        } else if (state === 'HI') {
          setLocationText("Serving our ʻOhana in Hawaiʻi");
        }
      } catch (error) {
        // Fallback is already set
        console.log("Could not detect location, using default.");
      }
    };

    checkLocation();
  }, []);

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-ohana-dark">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-ohana-purple/20 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-ohana-aqua/20 rounded-full blur-[100px]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-ohana-card/50 via-ohana-dark to-ohana-dark -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="text-center md:text-left space-y-6 relative z-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ohana-card border border-ohana-aqua/30 text-ohana-aqua text-sm font-bold tracking-wide uppercase mb-2 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
              <span className="w-2 h-2 rounded-full bg-ohana-aqua animate-pulse shadow-[0_0_10px_#22d3ee]"></span>
              {locationText}
            </div>
            
            <h1 className="font-display font-bold text-4xl md:text-6xl text-white leading-tight">
              Bring the <span className="text-transparent bg-clip-text bg-gradient-to-r from-ohana-aqua to-ohana-purple">Aloha Spirit</span> to Your Home Loan.
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-lg mx-auto md:mx-0">
              No corporate bank nonsense. Just a fast, friendly, and transparent mortgage process built for families like yours.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start pt-6">
              <a 
                href="#process"
                className="w-full sm:w-auto px-8 py-4 bg-ohana-aqua text-ohana-dark rounded-full font-bold text-lg hover:bg-cyan-300 transition-all shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] flex items-center justify-center gap-2 group"
              >
                Start Your Quote
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </a>
              
              <a 
                href="#knowledge"
                className="w-full sm:w-auto px-8 py-4 bg-transparent text-white border border-slate-700 rounded-full font-bold text-lg hover:border-ohana-purple hover:text-ohana-purple transition-all flex items-center justify-center gap-2 hover:bg-ohana-purple/5"
              >
                <PlayCircle size={20} />
                Watch Videos
              </a>
            </div>

            <div className="pt-8 flex items-center justify-center md:justify-start gap-6 text-slate-500">
               {/* Placeholders for trust badges */}
               <div className="font-bold text-sm uppercase tracking-widest hover:text-white transition-colors">Powered by Edge</div>
               <div className="w-px h-6 bg-slate-700"></div>
               <div className="font-bold text-sm uppercase tracking-widest hover:text-white transition-colors">5-Star Rated</div>
            </div>
          </div>

          {/* Image/Visual Content */}
          <div className="relative hidden md:block mt-10 md:mt-0">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-all duration-500 border border-slate-700 group">
              <div className="absolute inset-0 bg-ohana-purple/10 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
              {/* Randomly selected family photo */}
              <img 
                src={heroImage} 
                alt="A happy family enjoying Hawaii"
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ohana-dark via-transparent to-transparent z-20"></div>
            </div>
            
            {/* Floating Card - Positioned Bottom RIGHT to avoid covering faces */}
            <div className="absolute -bottom-8 -right-4 bg-ohana-card/95 backdrop-blur-md border border-ohana-purple/30 p-4 rounded-2xl shadow-xl max-w-xs animate-bounce z-40" style={{ animationDuration: '3s' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-ohana-purple/20 flex items-center justify-center text-ohana-purple">
                  <span className="font-bold text-lg">%</span>
                </div>
                <div>
                  <p className="text-xs text-ohana-aqua font-semibold uppercase">Current Status</p>
                  <p className="font-bold text-white">Rates Improving</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;