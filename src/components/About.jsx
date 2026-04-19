import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="py-24 px-6 bg-brand-dark relative overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2"
        >
          <h2 className="text-8xl md:text-[12rem] font-display text-brand-light drop-shadow-xl text-center md:text-left">about</h2>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 bg-brand-card/50 backdrop-blur-md border border-white/5 p-8 md:p-12 rounded-3xl shadow-xl space-y-6"
        >
          <p className="text-xl text-brand-text/90 leading-relaxed font-light">
            Welcome to my world of digital creation. I am Prakash Gurung, a passionate developer
            dedicated to crafting interactive, modern, and beautiful experiences.
          </p>
          <p className="text-lg text-brand-text/70 leading-relaxed">
            With a background in Information Technology and a keen eye for detail, I combine
            technical expertise with a personal touch to engineer solutions that stand out in
            today's competitive digital landscape.
          </p>
          <div className="flex items-center pt-4">
            <button className="px-8 py-3 rounded-full border border-brand-text/50 text-brand-text hover:bg-brand-light hover:text-brand-dark hover:border-brand-light transition-all flex items-center space-x-3 text-sm tracking-widest uppercase shadow-lg">
              <span>View Resume</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute top-1/2 left-1/4 w-[800px] height-[800px] border-[1px] border-brand-light/10 rounded-full aspect-square -translate-y-1/2 pointer-events-none"></div>
    </section>
  );
};

export default About;
