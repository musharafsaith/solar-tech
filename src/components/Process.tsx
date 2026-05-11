import { PROCESS_STEPS } from '../constants';

export default function Process() {
  return (
    <section id="process" className="py-24 bg-zinc-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Simple Process</h2>
        <p className="text-zinc-400 max-w-xl mx-auto">
          Going solar is easier than you think. We guide you through every step.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step, index) => (
            <div key={step.number} className="relative">
              <div className="mb-8 relative z-10">
                <span className="text-7xl font-black text-white/5 absolute -top-10 -left-6 select-none leading-none">
                  {step.number}
                </span>
                <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center font-bold relative z-20 text-white">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 relative z-10">{step.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed relative z-10">
                {step.description}
              </p>
              
              {/* Connector lines (Desktop) */}
              {index < PROCESS_STEPS.length - 1 && (
                <div className="hidden md:block absolute top-6 left-12 w-full h-[1px] bg-white/10 z-0"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
