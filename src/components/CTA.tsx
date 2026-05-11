import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 bg-orange-500 overflow-hidden relative">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 -skew-x-12 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to Start <br className="hidden md:block" /> Saving Energy?
          </h2>
          <p className="text-xl text-orange-50 mb-4">
            Join the solar revolution today. Get your free assessment and see how much you could save over the next 25 years.
          </p>
          <p className="text-orange-100/60 text-sm font-medium">No obligation. No hidden fees. Just clean energy.</p>
        </div>
        
        <div>
          <button className="bg-zinc-900 text-white px-12 py-6 rounded-full text-xl font-bold hover:bg-zinc-800 transition-all flex items-center gap-3 shadow-2xl active:scale-95 group">
            Get My Free Quote
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
