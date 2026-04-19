import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const Contact = () => {
  return (
    <section className="py-24 px-6 bg-brand-dark relative overflow-hidden" id="contact">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
        <div className="space-y-10">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-7xl md:text-[10rem] font-display text-brand-light leading-[0.85] drop-shadow-xl"
          >
            LET'S <br/> TALK.
          </motion.h2>
          <p className="text-brand-text/80 text-lg md:text-xl max-w-md font-light leading-relaxed bg-brand-card/30 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
            I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
          </p>
          
          <div className="pt-4 space-y-6">
            <div className="flex items-center space-x-6 text-brand-text hover:text-brand-light transition-colors group cursor-pointer w-max">
              <div className="w-14 h-14 rounded-full border-2 border-brand-light/30 flex items-center justify-center text-brand-light group-hover:bg-brand-light group-hover:text-brand-dark transition-all duration-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
              <span className="font-medium tracking-[0.1em] text-lg">{portfolioData.email}</span>
            </div>
            <div className="flex items-center space-x-6 text-brand-text hover:text-brand-light transition-colors group cursor-pointer w-max">
              <div className="w-14 h-14 rounded-full border-2 border-brand-light/30 flex items-center justify-center text-brand-light group-hover:bg-brand-light group-hover:text-brand-dark transition-all duration-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              </div>
              <span className="font-medium tracking-[0.1em] text-lg">{portfolioData.location}</span>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-brand-card/80 backdrop-blur-md p-10 md:p-12 rounded-[3rem] border border-white/10 shadow-2xl"
        >
          <form className="space-y-8">
            <div className="space-y-3">
              <label className="text-xs uppercase tracking-[0.2em] text-brand-text/60 font-bold ml-6">What's your name?</label>
              <input type="text" placeholder="John Doe" className="w-full bg-brand-dark border-2 border-brand-light/20 rounded-full px-8 py-5 text-brand-text text-lg focus:outline-none focus:border-brand-light transition-colors shadow-inner" />
            </div>
            <div className="space-y-3">
              <label className="text-xs uppercase tracking-[0.2em] text-brand-text/60 font-bold ml-6">Your email address</label>
              <input type="email" placeholder="john@example.com" className="w-full bg-brand-dark border-2 border-brand-light/20 rounded-full px-8 py-5 text-brand-text text-lg focus:outline-none focus:border-brand-light transition-colors shadow-inner" />
            </div>
            <div className="space-y-3">
              <label className="text-xs uppercase tracking-[0.2em] text-brand-text/60 font-bold ml-6">How can I help you?</label>
              <textarea placeholder="Write your message here..." rows="4" className="w-full bg-brand-dark border-2 border-brand-light/20 rounded-[2rem] px-8 py-6 text-brand-text text-lg focus:outline-none focus:border-brand-light transition-colors resize-none shadow-inner"></textarea>
            </div>
            <button type="button" className="w-full py-5 bg-brand-light text-brand-dark rounded-full font-bold uppercase tracking-[0.2em] hover:bg-white hover:scale-[1.02] transition-all shadow-[0_10px_20px_rgba(210,243,76,0.3)] text-sm">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
      
      {/* Background Decorative */}
      <div className="absolute top-0 right-0 w-full h-[500px] bg-[url('/hero-bg.jpg')] bg-cover opacity-[0.03] pointer-events-none mix-blend-overlay"></div>
    </section>
  );
};

export default Contact;
