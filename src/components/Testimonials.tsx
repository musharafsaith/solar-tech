import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 mb-4">What Our Clients Say</h2>
          <p className="text-zinc-500">Trusted by hundreds of families nationwide.</p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div 
              key={current}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-zinc-50 p-8 md:p-16 rounded-[40px] relative"
            >
              <Quote className="absolute top-8 right-8 text-orange-200" size={48} />
              <p className="text-2xl md:text-3xl text-zinc-700 italic mb-10 relative z-10 leading-relaxed font-light">
                "{TESTIMONIALS[current].content}"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={TESTIMONIALS[current].avatar} 
                  alt={TESTIMONIALS[current].name} 
                  className="w-16 h-16 rounded-full bg-zinc-200 border-2 border-white shadow-md"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-zinc-900 text-lg">{TESTIMONIALS[current].name}</h4>
                  <p className="text-zinc-500">{TESTIMONIALS[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button 
              onClick={prev}
              className="p-4 rounded-full bg-white border border-zinc-200 hover:border-orange-500 hover:text-orange-500 transition-all active:scale-90"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={next}
              className="p-4 rounded-full bg-white border border-zinc-200 hover:border-orange-500 hover:text-orange-500 transition-all active:scale-90"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
