import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { cafeInfo } from '../data';

export function Reviews() {
  const reviews = [
    {
      author: "Google Reviewer",
      text: "Excellent natural ambience and green surroundings. A perfect place to relax with friends.",
      highlight: "Beautiful ambience"
    },
    {
      author: "Google Reviewer",
      text: "The puff-base pizza is amazing. Good food and friendly staff making it a great family experience.",
      highlight: "Delicious food"
    },
    {
      author: "Google Reviewer",
      text: "Great parking space and very peaceful atmosphere. One of the best cafes near Kandlakoya.",
      highlight: "Relaxing environment"
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-forest-900 text-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif font-bold mb-4"
            >
              Loved by the OTC Community
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-4"
            >
              <div className="flex items-center text-beige">
                <Star size={24} fill="currentColor" />
                <Star size={24} fill="currentColor" />
                <Star size={24} fill="currentColor" />
                <Star size={24} fill="currentColor" />
                <div className="relative">
                  <Star size={24} className="text-beige/30" />
                  <div className="absolute inset-0 overflow-hidden w-1/2">
                    <Star size={24} fill="currentColor" className="text-beige" />
                  </div>
                </div>
              </div>
              <span className="text-2xl font-serif font-bold">{cafeInfo.rating} / 5</span>
              <span className="text-cream/70">({cafeInfo.reviewsCount} Google Reviews)</span>
            </motion.div>
          </div>
          <motion.a 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="#"
            className="border-b border-beige text-beige pb-1 hover:text-cream hover:border-cream transition-colors whitespace-nowrap"
          >
            Read More Reviews on Google
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-forest-800 p-8 rounded-[40px] flex flex-col justify-between shadow-xl border border-forest-700/50"
            >
              <div>
                <span className="inline-block px-3 py-1 bg-forest-900 rounded-full text-xs font-bold uppercase tracking-wider text-beige mb-6">
                  {review.highlight}
                </span>
                <p className="text-lg font-light leading-relaxed mb-8 italic">
                  "{review.text}"
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-forest-700 pt-6">
                <span className="font-serif font-medium">{review.author}</span>
                <span className="text-xs text-cream/50 uppercase tracking-widest">Google Review</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
