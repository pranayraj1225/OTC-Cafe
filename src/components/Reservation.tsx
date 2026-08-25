import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cafeInfo } from '../data';

export function Reservation() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate form submission
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="reservation" className="py-24 bg-cream relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="bg-forest-900 rounded-[40px] overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Form Area */}
            <div className="p-10 md:p-16 lg:p-20 text-cream flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Your Table Is Waiting</h2>
                <p className="text-cream/80 font-light mb-10 text-lg text-balance">
                  Planning a relaxed meal, coffee date, family outing or evening with friends? Reserve your table at {cafeInfo.shortName}.
                </p>

                {status === 'success' ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-forest-800 p-8 rounded-xl border border-beige/20 text-center"
                  >
                    <h3 className="text-2xl font-serif font-medium text-beige mb-2">Request Received</h3>
                    <p className="text-cream/80 font-light">
                      We have received your reservation request. We will confirm your table shortly. 
                      <br/><br/>For immediate assistance, please call us at {cafeInfo.phone}.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-cream/70 mb-2">Name</label>
                        <input required type="text" id="name" className="w-full bg-forest-800 border border-forest-700 rounded-lg px-4 py-3 text-cream focus:outline-none focus:border-beige transition-colors" />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-cream/70 mb-2">Phone</label>
                        <input required type="tel" id="phone" className="w-full bg-forest-800 border border-forest-700 rounded-lg px-4 py-3 text-cream focus:outline-none focus:border-beige transition-colors" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label htmlFor="date" className="block text-sm font-medium text-cream/70 mb-2">Date</label>
                        <input required type="date" id="date" className="w-full bg-forest-800 border border-forest-700 rounded-lg px-4 py-3 text-cream focus:outline-none focus:border-beige transition-colors [color-scheme:dark]" />
                      </div>
                      <div>
                        <label htmlFor="time" className="block text-sm font-medium text-cream/70 mb-2">Time</label>
                        <input required type="time" id="time" className="w-full bg-forest-800 border border-forest-700 rounded-lg px-4 py-3 text-cream focus:outline-none focus:border-beige transition-colors [color-scheme:dark]" />
                      </div>
                      <div>
                        <label htmlFor="guests" className="block text-sm font-medium text-cream/70 mb-2">Guests</label>
                        <select id="guests" className="w-full bg-forest-800 border border-forest-700 rounded-lg px-4 py-3 text-cream focus:outline-none focus:border-beige transition-colors">
                          {[1,2,3,4,5,6,7,8,"9+"].map(num => (
                            <option key={num} value={num}>{num} Person{num !== 1 ? 's' : ''}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center">
                      <button 
                        type="submit" 
                        disabled={status === 'submitting'}
                        className="w-full sm:w-auto bg-cream text-forest-900 px-8 py-4 rounded-sm font-semibold tracking-wide hover:shadow-xl transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {status === 'submitting' ? 'Submitting...' : 'Request Reservation'}
                      </button>
                      <a 
                        href={`tel:${cafeInfo.phone.replace(/\s+/g, '')}`}
                        className="w-full sm:w-auto text-center border border-cream/30 text-cream px-8 py-4 rounded-sm font-semibold tracking-wide hover:bg-cream hover:text-forest-900 transition-all duration-300"
                      >
                        Call {cafeInfo.phone}
                      </a>
                    </div>
                  </form>
                )}
              </motion.div>
            </div>
            
            {/* Visual Area */}
            <div className="hidden lg:block bg-forest-800 relative">
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop" 
                alt="Cafe interior for reservation" 
                className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-overlay"
              />
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
