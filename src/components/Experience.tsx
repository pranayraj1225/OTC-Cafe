import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Utensils, Coffee, Users, Sun, Car } from 'lucide-react';

export function Experience() {
  const features = [
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Green & Peaceful",
      description: "Surrounded by trees and greenery, creating a relaxing atmosphere away from the city noise."
    },
    {
      icon: <Utensils className="w-8 h-8" />,
      title: "Delicious Food",
      description: "A diverse menu featuring continental dishes, pizzas, starters, desserts and more."
    },
    {
      icon: <Coffee className="w-8 h-8" />,
      title: "Great Coffee",
      description: "Highlight coffee experiences including cappuccino, latte, iced coffee and hot coffee."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Perfect Hangout",
      description: "A comfortable destination for friends, couples and families to spend quality time together."
    },
    {
      icon: <Sun className="w-8 h-8" />,
      title: "Outdoor Experience",
      description: "Beautiful natural outdoor atmosphere and spacious seating under the open sky."
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: "Easy Parking",
      description: "Spacious and convenient parking experience to make your visit completely hassle-free."
    }
  ];

  return (
    <section id="experience" className="py-24 bg-beige/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-charcoal font-bold mb-6"
          >
            What Makes OTC Special
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-charcoal/70 font-light"
          >
            Designed to be your everyday getaway, blending nature's calm with exceptional culinary experiences.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-cream p-8 rounded-[40px] shadow-sm hover:shadow-md transition-shadow duration-300 border border-forest-900/10"
            >
              <div className="text-forest-900 mb-6 bg-forest-900/5 inline-flex p-4 rounded-full">
                {feature.icon}
              </div>
              <h3 className="text-xl font-serif font-bold text-charcoal mb-3">
                {feature.title}
              </h3>
              <p className="text-charcoal/70 font-light leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
