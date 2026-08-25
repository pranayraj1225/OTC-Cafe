import React from 'react';
import { motion } from 'motion/react';
import { images } from '../data';

export function FeaturedFood() {
  return (
    <section className="bg-forest-900 text-cream overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Text Area */}
        <div className="py-24 px-6 lg:px-16 xl:px-24 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
              Made for <br/>Hungry Moments
            </h2>
            <p className="text-lg md:text-xl text-cream/80 font-light leading-relaxed mb-10 text-balance">
              From satisfying meals to comforting coffee and desserts, discover flavours that keep guests coming back. We take pride in quality ingredients and beautiful presentation.
            </p>
            <a 
              href="#menu"
              className="inline-block bg-cream text-forest-900 px-8 py-4 rounded-full text-base font-medium hover:bg-beige transition-colors duration-300"
            >
              Explore the Menu
            </a>
          </motion.div>
        </div>
        
        {/* Image Area */}
        <div className="h-[50vh] lg:h-auto relative">
          <motion.div
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <img 
              src={images.featuredFood} 
              alt="Featured delicious pizza at OTC" 
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
