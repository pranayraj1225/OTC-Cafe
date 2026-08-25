import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Experience', href: '#experience' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-forest-900/95 backdrop-blur-sm text-cream py-4 shadow-lg'
          : 'bg-transparent text-cream py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex flex-col">
          <span className="font-serif text-3xl font-bold tracking-tighter leading-none">OTC</span>
          <span className="text-[10px] tracking-[0.3em] uppercase opacity-60">Old Trees Cafe</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-8">
          <div className="flex space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium tracking-wide uppercase hover:text-earth-700 transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>
          <a
            href="#reservation"
            className={`px-6 py-2 rounded-full text-sm font-semibold tracking-wide uppercase transition-all duration-300 ${
              isScrolled
                ? 'bg-forest-900 text-cream hover:bg-forest-800'
                : 'bg-cream text-forest-900 hover:bg-beige'
            }`}
          >
            Reserve a Table
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden text-cream p-2"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open Menu"
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-forest-900 z-50 flex flex-col px-6 py-8"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-serif text-2xl font-bold text-cream">OTC.</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-cream p-2"
                aria-label="Close Menu"
              >
                <X size={32} />
              </button>
            </div>
            
            <div className="flex flex-col space-y-6 text-center mt-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-serif text-cream hover:text-beige transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-8">
                <a
                  href="#reservation"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-block bg-cream text-forest-900 px-8 py-4 rounded-full text-lg font-medium w-full max-w-xs mx-auto"
                >
                  Reserve a Table
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
