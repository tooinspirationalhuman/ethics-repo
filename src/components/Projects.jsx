import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const Projects = () => {
  return (
    <section className="py-24 px-6 bg-brand-dark overflow-hidden relative" id="works">
      <div className="max-w-7xl mx-auto z-10 relative">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-brand-light/20 pb-8">
          <h2 className="text-6xl md:text-8xl font-display text-brand-light text-center md:text-left drop-shadow-lg">
            PROJECTS
          </h2>
          <button className="hidden md:flex px-8 py-3 rounded-full border-2 border-brand-light text-brand-light hover:bg-brand-light hover:text-brand-dark transition-all items-center space-x-3 text-xs uppercase tracking-[0.2em] font-bold shadow-[0_0_10px_rgba(210,243,76,0.2)]">
            <span>View All</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {portfolioData.projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[450px] w-full rounded-[3rem] overflow-hidden bg-brand-card border border-white/5 cursor-pointer shadow-2xl"
            >
              <div className="absolute inset-0 bg-brand-light/5 group-hover:bg-brand-light/10 transition-colors duration-500 z-0"></div>
              
              <div className="absolute inset-0 p-10 flex flex-col justify-end z-10 bg-gradient-to-t from-brand-dark via-brand-dark/80 to-transparent">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase tracking-widest px-4 py-1.5 bg-brand-light text-brand-dark rounded-full font-bold shadow-md">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-5xl font-display text-brand-text mb-4 group-hover:text-brand-light transition-colors tracking-wide">{project.title}</h3>
                <p className="text-brand-text/70 text-base line-clamp-2 max-w-sm font-light leading-relaxed">{project.description}</p>
                
                <div className="mt-8 flex space-x-4 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                  <a href={project.liveUrl} className="px-6 py-3 bg-brand-light text-brand-dark rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:scale-105 transition-all shadow-lg">
                    Live Demo
                  </a>
                  <a href={project.codeUrl} className="px-6 py-3 border-2 border-brand-light text-brand-light rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-brand-light hover:text-brand-dark hover:scale-105 transition-all shadow-lg">
                    View Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
       {/* Background accent */}
       <div className="absolute bottom-0 right-0 w-[80vw] h-[80vw] rounded-full bg-brand-light/5 blur-[120px] pointer-events-none -z-0 translate-x-1/2 translate-y-1/2"></div>
    </section>
  );
};

export default Projects;
