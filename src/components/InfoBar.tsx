import React from 'react';
import { cafeInfo } from '../data';
import { Star, MapPin, Clock, IndianRupee } from 'lucide-react';

export function InfoBar() {
  return (
    <div className="bg-cream text-forest-900 py-8 border-t border-b border-forest-900/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 divide-x-0 md:divide-x divide-forest-900/10">
          
          {/* Rating */}
          <div className="flex flex-col items-center justify-center text-center space-y-2">
            <div className="flex items-center space-x-1 text-forest-900">
              <Star size={18} fill="currentColor" />
              <span className="font-serif font-bold text-lg">{cafeInfo.rating} Rating</span>
            </div>
            <p className="text-[10px] tracking-widest uppercase opacity-60">{cafeInfo.reviewsCount} Google Reviews</p>
          </div>

          {/* Price */}
          <div className="flex flex-col items-center justify-center text-center space-y-2">
            <div className="flex items-center space-x-1 text-forest-900">
              <IndianRupee size={18} />
              <span className="font-serif font-bold text-lg">Price Range</span>
            </div>
            <p className="text-[10px] tracking-widest uppercase opacity-60">{cafeInfo.priceRange} per person</p>
          </div>

          {/* Hours */}
          <div className="flex flex-col items-center justify-center text-center space-y-2">
            <div className="flex items-center space-x-1 text-forest-900">
              <Clock size={18} />
              <span className="font-serif font-bold text-lg">Today's Hours</span>
            </div>
            <p className="text-[10px] tracking-widest uppercase opacity-60">{cafeInfo.shortHours}</p>
          </div>

          {/* Location */}
          <div className="flex flex-col items-center justify-center text-center space-y-2">
            <div className="flex items-center space-x-1 text-forest-900">
              <MapPin size={18} />
              <span className="font-serif font-bold text-lg">Location</span>
            </div>
            <p className="text-[10px] tracking-widest uppercase opacity-60">{cafeInfo.location}</p>
          </div>

        </div>
      </div>
    </div>
  );
}
