import React from 'react';
import { motion } from 'motion/react';
import { Instagram as InstagramIcon } from 'lucide-react';
import { cafeInfo, images } from '../data';

export function Instagram() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-charcoal font-bold mb-4"
          >
            Follow the OTC Vibe
          </motion.h2>
          <motion.a 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            href={`https://instagram.com/${cafeInfo.instagram.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-forest-700 hover:text-forest-900 font-medium transition-colors"
          >
            <InstagramIcon size={20} />
            {cafeInfo.instagram}
          </motion.a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.instagram.map((img, index) => (
            <motion.a
              key={index}
              href={`https://instagram.com/${cafeInfo.instagram.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative aspect-square rounded-[40px] overflow-hidden group block shadow-xl"
            >
              <img 
                src={img} 
                alt="OTC Instagram post" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                <InstagramIcon className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-8 h-8" />
              </div>
            </motion.a>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a
            href={`https://instagram.com/${cafeInfo.instagram.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-forest-900/20 text-forest-900 px-8 py-4 rounded-sm font-semibold tracking-wide uppercase hover:bg-forest-900 hover:text-cream hover:border-forest-900 transition-colors duration-300"
          >
            Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
