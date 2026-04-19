import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <nav className="fixed w-full top-0 z-50 glass py-4">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-brand-light font-display text-3xl tracking-wider"
        >
          PRAKASH
        </motion.div>
        <motion.ul 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="hidden md:flex space-x-12 text-sm uppercase tracking-[0.2em] text-brand-text/80"
        >
          {['About', 'Works', 'Skills', 'Contact'].map((item) => (
            <li key={item} className="hover:text-brand-light cursor-pointer transition-colors">
              {item}
            </li>
          ))}
        </motion.ul>
      </div>
    </nav>
  );
};

export default Navbar;
