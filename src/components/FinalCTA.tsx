import React from 'react';
import { motion } from 'motion/react';
import { images } from '../data';

export function FinalCTA() {
  return (
    <section className="relative py-32 flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src={images.hero} 
          alt="Cafe background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-forest-900/80 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-cream">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-serif font-bold leading-tight mb-6">
            Good Food. Green Surroundings. <br className="hidden md:block"/>Great Memories.
          </h2>
          <p className="text-lg md:text-xl font-light text-cream/80 mb-10 max-w-2xl mx-auto">
            Make your next coffee, meal or get-together a little more memorable.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#reservation"
              className="w-full sm:w-auto bg-cream text-forest-900 px-8 py-4 rounded-sm text-base font-semibold tracking-wide uppercase hover:bg-beige transition-colors duration-300"
            >
              Reserve a Table
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto bg-transparent border border-cream text-cream px-8 py-4 rounded-sm text-base font-semibold tracking-wide uppercase hover:bg-cream/10 transition-colors duration-300"
            >
              Get Directions
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
