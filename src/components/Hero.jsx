import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 px-6">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <h1 className="text-7xl md:text-9xl font-display text-brand-light uppercase leading-[0.85] tracking-tight mb-8 drop-shadow-lg">
            WEB <br/> MASTER
          </h1>
          <p className="text-lg max-w-md text-brand-text/90 mb-10 leading-relaxed bg-brand-dark/50 p-4 rounded-xl border border-brand-light/10 backdrop-blur-sm shadow-xl">
            {portfolioData.about}
          </p>
          <div className="flex items-center space-x-6">
            <button className="px-8 py-3 rounded-full border-2 border-brand-light text-brand-light hover:bg-brand-light hover:text-brand-dark transition-all duration-300 uppercase tracking-widest text-sm font-semibold shadow-[0_0_15px_rgba(210,243,76,0.3)] hover:shadow-[0_0_25px_rgba(210,243,76,0.5)]">
              Discover
            </button>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[600px] w-full bg-brand-light/95 rounded-[3rem] overflow-hidden flex items-center justify-center p-4 border border-brand-light shadow-2xl z-20"
        >
          <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center mix-blend-overlay opacity-50"></div>
          
          <img src="/profile.png" alt="Profile" className="w-[85%] h-auto object-cover rounded-2xl drop-shadow-2xl" onError={(e) => e.target.style.display = 'none'} />
          <div className="absolute inset-0 flex items-center justify-center text-brand-dark/20 font-display text-6xl -z-10">PHOTO</div>

          <div className="absolute bottom-6 right-6 w-32 h-32 md:w-40 md:h-40 border-2 border-brand-dark/20 rounded-full flex items-center justify-center animate-[spin_15s_linear_infinite] bg-brand-light/50 backdrop-blur-md shadow-lg">
             <svg viewBox="0 0 100 100" className="w-[90%] h-[90%] overflow-visible">
               <path id="curve" d="M 50 50 m -40 0 a 40 40 0 1 1 80 0 a 40 40 0 1 1 -80 0" fill="transparent"/>
               <text className="text-[12px] font-sans font-bold uppercase tracking-[0.25em] fill-brand-dark">
                 <textPath href="#curve" startOffset="0">
                   FULL STACK • DEVELOPER • 
                 </textPath>
               </text>
             </svg>
          </div>
        </motion.div>
      </div>
      
      {/* Background Decorative "WEB" text */}
      <div className="absolute top-[10%] left-0 w-[120%] -ml-[10%] overflow-hidden opacity-5 pointer-events-none text-[35vw] font-display text-brand-light whitespace-nowrap leading-none select-none z-0">
        WEB DEV
      </div>
    </section>
  );
};

export default Hero;
