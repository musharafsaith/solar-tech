import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2072&auto=format&fit=crop" 
          alt="Solar Panels Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-zinc-900/60 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
            Stop Paying High <br />
            <span className="text-orange-500">Electricity Bills</span>
          </h1>
          <p className="text-xl text-zinc-200 mb-10 leading-relaxed max-w-xl">
            Switch to a premium solar energy system designed for your home. Save money, increase property value, and help the planet.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-orange-500 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-orange-600 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-orange-500/30 active:scale-95">
              Get Free Quote
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all active:scale-95">
              Learn More
            </button>
          </div>
        </motion.div>
      </div>

      {/* Decorative vertical rail text (Elementor-style prestige touch) */}
      <div className="hidden lg:block absolute right-10 bottom-20 z-10">
        <p className="text-white/20 font-bold uppercase tracking-[0.5em] text-sm [writing-mode:vertical-rl] rotate-180">
          Sustainable living • Premium Tech
        </p>
      </div>
    </section>
  );
}
