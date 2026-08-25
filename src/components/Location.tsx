import React from 'react';
import { motion } from 'motion/react';
import { cafeInfo } from '../data';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';

export function Location() {
  return (
    <section id="contact" className="py-24 bg-beige/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Info */}
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif text-charcoal font-bold mb-10"
            >
              Find Us in Kompally
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-8"
            >
              <div className="flex gap-4">
                <div className="text-forest-700 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl mb-1 text-charcoal">Address</h3>
                  <p className="text-charcoal/70 font-light leading-relaxed">{cafeInfo.address}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-forest-700 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl mb-1 text-charcoal">Phone</h3>
                  <p className="text-charcoal/70 font-light leading-relaxed">
                    <a href={`tel:${cafeInfo.phone.replace(/\s+/g, '')}`} className="hover:text-forest-700 transition-colors">
                      {cafeInfo.phone}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-forest-700 shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl mb-1 text-charcoal">Hours</h3>
                  <p className="text-charcoal/70 font-light leading-relaxed">{cafeInfo.hours}</p>
                </div>
              </div>

              <div className="pt-6">
                <a 
                  href="#"
                  className="inline-flex items-center gap-2 bg-forest-900 text-cream px-8 py-4 rounded-sm font-semibold tracking-wide uppercase hover:bg-forest-800 transition-colors duration-300 shadow-md"
                >
                  <Navigation size={18} />
                  Get Directions
                </a>
              </div>
            </motion.div>
          </div>

          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-[400px] lg:h-[500px] bg-cream rounded-[40px] shadow-xl overflow-hidden relative border border-forest-900/10"
          >
            {/* Visual map placeholder representing Google Maps */}
            <div className="absolute inset-0 bg-beige/50">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" 
                alt="Map area" 
                className="w-full h-full object-cover opacity-50 sepia-[.3]"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-cream p-4 rounded-full shadow-lg flex items-center justify-center animate-bounce">
                  <MapPin className="text-forest-700 w-8 h-8" />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
