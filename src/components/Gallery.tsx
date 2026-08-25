import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { images } from '../data';
import { X, ZoomIn } from 'lucide-react';

export function Gallery() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);
  
  // Create a mix of image types for the masonry effect visually
  const heights = ['h-[250px]', 'h-[350px]', 'h-[450px]', 'h-[300px]', 'h-[400px]', 'h-[250px]', 'h-[350px]', 'h-[300px]'];

  return (
    <section id="gallery" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-charcoal font-bold mb-6"
          >
            Gallery
          </motion.h2>
        </div>

        {/* CSS Columns for simple Masonry */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.gallery.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1 }}
              className={`relative group rounded-[40px] shadow-lg overflow-hidden break-inside-avoid cursor-pointer ${heights[i]}`}
              onClick={() => setSelectedImg(img)}
            >
              <img 
                src={img} 
                alt={`OTC Gallery Image ${i+1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-forest-900/0 group-hover:bg-forest-900/40 transition-colors duration-300 flex items-center justify-center">
                <ZoomIn className="text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-8 h-8" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 sm:p-8"
          >
            <button 
              className="absolute top-6 right-6 text-cream/70 hover:text-cream z-[101]"
              onClick={(e) => { e.stopPropagation(); setSelectedImg(null); }}
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              src={selectedImg}
              alt="Enlarged view"
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
