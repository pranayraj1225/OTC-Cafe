import React from 'react';
import { motion } from 'motion/react';
import { images } from '../data';

export function About() {
  return (
    <section id="about" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] rounded-[40px] overflow-hidden shadow-2xl"
          >
            <img 
              src={images.about} 
              alt="OTC Cafe Environment" 
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col space-y-6"
          >
            <div className="inline-block border border-forest-900/20 rounded-full px-4 py-1 mb-6 w-fit">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-forest-900/80">
                The OTC Experience
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-charcoal font-bold leading-tight">
              A Place to Slow Down
            </h2>
            <div className="space-y-4 text-charcoal/80 font-light leading-relaxed text-lg">
              <p>
                Surrounded by greenery and designed for relaxed moments, OTC \u2013 Kompally is more than just a place to eat. It's a comfortable escape where great food, coffee, nature, and good company come together.
              </p>
              <p>
                Whether you're looking for a peaceful morning coffee, a relaxed family lunch, or an evening hangout with friends under the stars, our spacious outdoor seating and warm ambience provide the perfect setting.
              </p>
            </div>
            <div className="pt-6">
              <a 
                href="#experience"
                className="inline-block border border-forest-900 text-forest-900 px-8 py-4 rounded-sm font-semibold tracking-wide hover:bg-forest-900 hover:text-cream transition-all duration-300"
              >
                Discover Our Story
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
