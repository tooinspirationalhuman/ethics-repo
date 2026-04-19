import React from 'react';

const Footer = () => {
  return (
    <footer className="py-10 border-t border-brand-light/10 text-center text-brand-text/50 text-sm bg-brand-dark relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <p className="tracking-wider">&copy; {new Date().getFullYear()} PRAKASH GURUNG. ALL RIGHTS RESERVED.</p>
        <div className="flex space-x-8 mt-6 md:mt-0">
           {['LinkedIn', 'GitHub', 'Twitter'].map(link => (
             <a key={link} href="#" className="hover:text-brand-light transition-colors uppercase tracking-[0.2em] text-xs font-bold flex items-center group">
               {link}
               <svg className="w-3 h-3 ml-1 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
             </a>
           ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
