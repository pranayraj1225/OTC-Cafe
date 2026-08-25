import React from 'react';
import { motion } from 'motion/react';
import { images } from '../data';

export function Ambience() {
  return (
    <section className="py-24 bg-beige/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="text-center max-w-4xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif text-charcoal font-bold mb-8 text-balance"
          >
            Come for the Food. <br className="hidden md:block"/>Stay for the Atmosphere.
          </motion.h2>
        </div>

        {/* Collage Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 lg:gap-8 h-auto md:h-[600px]">
          
          {/* Main Large Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-8 relative h-[300px] md:h-full rounded-[40px] overflow-hidden group shadow-xl"
          >
            <img src={images.ambience[0]} alt="Cafe seating" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/20 flex items-end p-8">
              <p className="text-cream font-serif text-2xl md:text-3xl font-medium italic">
                \u201cA beautiful place surrounded by trees.\u201d
              </p>
            </div>
          </motion.div>

          <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-6 lg:gap-8">
            {/* Top Small Image */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative h-[200px] md:h-[285px] rounded-[40px] overflow-hidden group shadow-xl"
            >
              <img src={images.ambience[1]} alt="Coffee vibe" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/20 flex items-end p-4 md:p-6">
                <p className="text-cream font-serif text-lg font-medium italic leading-snug">
                  \u201cPleasant atmosphere and great food.\u201d
                </p>
              </div>
            </motion.div>

            {/* Bottom Small Image */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="relative h-[200px] md:h-[285px] rounded-[40px] overflow-hidden group shadow-xl"
            >
              <img src={images.ambience[2]} alt="Evening ambiance" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/20 flex items-end p-4 md:p-6">
                <p className="text-cream font-serif text-lg font-medium italic leading-snug">
                  \u201cA good place to spend time with friends and family.\u201d
                </p>
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
