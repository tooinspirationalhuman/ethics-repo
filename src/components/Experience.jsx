import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const Experience = () => {
  return (
    <section className="py-24 px-6 bg-brand-dark overflow-hidden relative" id="experience">
      <div className="max-w-7xl mx-auto z-10 relative">
        <h2 className="text-6xl md:text-8xl font-display text-brand-light mb-16 border-b border-brand-light/20 pb-8 text-center md:text-left drop-shadow-xl">
          EDUCATION
        </h2>
        
        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-brand-light/50 before:to-transparent">
          {portfolioData.education.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-brand-dark bg-brand-light shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(210,243,76,0.6)] z-10"></div>
              
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-brand-card/80 backdrop-blur-sm p-6 md:p-8 rounded-3xl border border-white/5 shadow-2xl hover:border-brand-light/50 transition-colors">
                <div className="text-brand-light font-bold text-xs tracking-[0.2em] uppercase mb-3 bg-brand-dark/50 inline-block px-3 py-1 rounded-full">{item.date}</div>
                <h3 className="text-3xl font-display text-brand-text mb-2 tracking-wide">{item.title}</h3>
                <h4 className="text-lg text-brand-light/80 mb-4 italic">{item.institution}</h4>
                <p className="text-brand-text/70 text-sm leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative large circle */}
       <div className="absolute top-1/4 right-0 w-[600px] h-[600px] border-2 border-brand-light/5 rounded-full translate-x-1/3 pointer-events-none -z-0"></div>
    </section>
  );
};

export default Experience;
