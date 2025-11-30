'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: 0 }}
      animate={{
        y: scrolled ? 12 : 0,
      }}
      transition={{ duration: 0.3 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'px-6' : 'px-0'
      }`}
    >
      <div
        className={`max-w-7xl mx-auto transition-all duration-300 ${
          scrolled
            ? 'glass-strong rounded-3xl px-8 py-4'
            : 'bg-transparent px-6 py-6'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold">
            <span className="gradient-text">HUCO</span>
            <span className="text-gray-900 ml-2">STUDIO</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">
              Services
            </a>
            <a href="#about" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">
              About
            </a>
            <a href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">
              Contact
            </a>
            <a
              href="#contact"
              className="px-6 py-2.5 rounded-full bg-linear-to-r from-orange-600 to-orange-500 text-white font-medium hover:shadow-lg hover:shadow-orange-500/50 transition-all hover:scale-105"
            >
              Get Started
            </a>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden text-gray-900">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </motion.nav>
  );
}

