import React from 'react';
import { motion } from 'motion/react';
import { images, cafeInfo } from '../data';
import { ChevronDown } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${images.hero})` }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest-900/60 via-forest-900/50 to-forest-900/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-beige text-sm md:text-base font-semibold tracking-[0.2em] uppercase mb-4">
            {cafeInfo.shortName}
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-cream font-bold leading-tight mb-6"
        >
          Where Good Food <br className="hidden md:block" />
          <span className="italic font-light">Meets Great Vibes</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-cream/90 max-w-2xl mx-auto mb-10 text-balance font-light leading-relaxed"
        >
          A beautiful green escape in Kompally for delicious food, great coffee, and memorable moments with friends and family.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#reservation"
            className="w-full sm:w-auto bg-cream text-forest-900 px-8 py-4 rounded-sm text-base font-semibold tracking-wide hover:shadow-xl transition-all duration-300"
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            className="w-full sm:w-auto bg-transparent border border-cream text-cream px-8 py-4 rounded-sm text-base font-semibold tracking-wide hover:bg-cream hover:text-forest-900 transition-all duration-300"
          >
            Explore Menu
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream flex flex-col items-center"
      >
        <span className="text-xs uppercase tracking-widest mb-2 opacity-70">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={24} className="opacity-70" />
        </motion.div>
      </motion.div>
    </section>
  );
}
