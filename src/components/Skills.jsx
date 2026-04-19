import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Skills = () => {
  return (
    <section className="py-24 bg-brand-light text-brand-dark overflow-hidden relative" id="skills">
      <div className="max-w-7xl mx-auto px-6 mb-16 relative z-10">
        <h2 className="text-6xl md:text-8xl font-display text-center md:text-left drop-shadow-md">
          SKILLS
        </h2>
      </div>

      <div className="relative flex min-w-full overflow-x-hidden group whitespace-nowrap bg-brand-dark py-8 border-y-[12px] border-brand-dark/90 shadow-2xl">
        <div className="animate-[marquee_25s_linear_infinite] flex space-x-12 items-center px-6 min-w-full">
           {portfolioData.skills.map((skill, index) => (
             <span key={index} className="text-5xl md:text-7xl font-display text-brand-light opacity-80 hover:opacity-100 transition-opacity uppercase shrink-0 tracking-wider">
               {skill} <span className="text-brand-text opacity-30 ml-8 text-3xl align-middle">•</span>
             </span>
           ))}
        </div>
        <div className="animate-[marquee_25s_linear_infinite] flex space-x-12 items-center px-6 min-w-full absolute top-8">
           {portfolioData.skills.map((skill, index) => (
             <span key={index} className="text-5xl md:text-7xl font-display text-brand-light opacity-80 hover:opacity-100 transition-opacity uppercase shrink-0 tracking-wider">
               {skill} <span className="text-brand-text opacity-30 ml-8 text-3xl align-middle">•</span>
             </span>
           ))}
        </div>
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </section>
  );
};

export default Skills;
