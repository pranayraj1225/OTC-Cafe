import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { images } from '../data';

type Category = 'All' | 'Pizza' | 'Continental' | 'Coffee' | 'Desserts';

export function MenuPreview() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const categories: Category[] = ['All', 'Pizza', 'Continental', 'Coffee', 'Desserts'];

  const menuItems = [
    { name: 'Puff Base Pizza', category: 'Pizza', description: 'A unique, flaky puff pastry crust with rich toppings and cheese.', highlight: true },
    { name: 'Hot Chocolate', category: 'Coffee', description: 'Rich, thick, and deeply comforting.' },
    { name: 'Grilled Chicken', category: 'Continental', description: 'Perfectly charred and served with roasted vegetables.' },
    { name: 'Cappuccino', category: 'Coffee', description: 'Classic espresso with perfectly textured milk.' },
    { name: 'Butter Garlic Prawns', category: 'Continental', description: 'Succulent prawns tossed in rich garlic butter sauce.', highlight: true },
    { name: 'Gluten-Free Chocolate Cake', category: 'Desserts', description: 'Decadent, rich, and completely gluten-free.' },
    { name: 'Chicken Wings', category: 'Continental', description: 'Crispy on the outside, tender on the inside.' },
    { name: 'Latte', category: 'Coffee', description: 'Smooth espresso balanced with steamed milk.' },
  ];

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-charcoal font-bold mb-4"
          >
            A Taste Worth Coming Back For
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-charcoal/70 font-light italic"
          >
            From comforting classics to memorable cafe favourites.
          </motion.p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-sm text-sm font-semibold tracking-wide uppercase transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-forest-900 text-cream shadow-md'
                  : 'bg-transparent text-charcoal/70 border border-charcoal/20 hover:border-forest-900 hover:text-forest-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 mb-16 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="flex justify-between items-start border-b border-charcoal/10 pb-6 group"
              >
                <div className="pr-4">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-serif font-bold text-charcoal group-hover:text-forest-700 transition-colors">
                      {item.name}
                    </h3>
                    {item.highlight && (
                      <span className="bg-earth-600/10 text-earth-700 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="text-charcoal/60 font-light text-sm">{item.description}</p>
                </div>
                <div className="shrink-0 pt-1">
                  <span className="text-forest-900 font-medium">View Menu</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="text-center">
          <a
            href="#reservation"
            className="inline-block bg-forest-900 text-cream px-10 py-4 rounded-sm font-semibold tracking-wide uppercase hover:shadow-xl transition-all duration-300"
          >
            View Full Menu
          </a>
        </div>

      </div>
    </section>
  );
}
