import React from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

export function ReviewHighlight() {
  return (
    <section className="py-24 bg-beige/30 flex items-center justify-center overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <Quote className="w-64 h-64 text-forest-900/5 rotate-180" />
      </div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Quote className="w-12 h-12 text-forest-700 mx-auto mb-8" />
          <h2 className="text-3xl md:text-5xl font-serif text-charcoal font-medium italic leading-relaxed mb-8">
            \u201cA beautiful place surrounded by trees, with yummy food and a great atmosphere.\u201d
          </h2>
          <p className="text-forest-900 font-bold tracking-widest uppercase text-sm">
            \u2014 Google Guest
          </p>
        </motion.div>
      </div>
    </section>
  );
}
