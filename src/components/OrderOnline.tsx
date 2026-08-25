import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';

export function OrderOnline() {
  return (
    <section className="py-16 bg-earth-700 text-cream border-t border-earth-600">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-center gap-8"
        >
          <div className="flex-1 md:text-right">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-2">Craving OTC?</h2>
            <p className="text-cream/80 font-light text-lg">Enjoy your favourites from wherever you are.</p>
          </div>
          
          <div className="flex-shrink-0">
            <button className="flex items-center gap-2 bg-cream text-earth-700 px-8 py-4 rounded-sm font-semibold tracking-wide uppercase hover:bg-beige transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1">
              <ShoppingBag size={20} />
              <span>Order Online</span>
            </button>
          </div>
          
          <div className="flex-1 hidden md:block"></div>
        </motion.div>
      </div>
    </section>
  );
}
