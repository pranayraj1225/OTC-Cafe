import React from 'react';
import { cafeInfo } from '../data';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-cream text-forest-900 pt-20 pb-10 border-t border-forest-900/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="font-serif text-3xl font-bold tracking-wide block mb-4">
              OTC.
            </a>
            <p className="text-cream/70 font-light mb-6">
              Good food. Great coffee. Beautiful surroundings.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-earth-700">Explore</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Menu', 'Gallery', 'Reviews'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase() === 'home' ? '' : link.toLowerCase()}`} className="text-forest-900/70 hover:text-earth-700 transition-colors text-sm uppercase tracking-widest font-medium">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-earth-700">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href={`tel:${cafeInfo.phone.replace(/\s+/g, '')}`} className="text-forest-900/70 hover:text-earth-700 transition-colors text-sm uppercase tracking-widest font-medium">
                  {cafeInfo.phone}
                </a>
              </li>
              <li>
                <a href="#contact" className="text-forest-900/70 hover:text-earth-700 transition-colors text-sm leading-relaxed block uppercase tracking-widest font-medium">
                  {cafeInfo.address}
                </a>
              </li>
            </ul>
          </div>

          {/* Action */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-earth-700">Visit Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="#reservation" className="inline-block bg-forest-900 text-cream px-6 py-2 rounded-sm text-sm font-semibold tracking-wide uppercase hover:bg-forest-800 transition-colors">
                  Reserve a Table
                </a>
              </li>
              <li>
                <a 
                  href={`https://instagram.com/${cafeInfo.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-forest-900/70 hover:text-earth-700 transition-colors text-sm uppercase tracking-widest font-medium"
                >
                  Follow on Instagram
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-forest-900/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-forest-900/50 text-xs text-center md:text-left tracking-widest uppercase">
            &copy; {currentYear} {cafeInfo.name}. All rights reserved.
          </p>
          <div className="flex gap-4 text-forest-900/50 text-xs tracking-widest uppercase">
            <a href="#" className="hover:text-earth-700 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-earth-700 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
