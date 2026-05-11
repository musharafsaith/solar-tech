import { Zap, Sun, Battery, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../constants';

const ICON_MAP: Record<string, any> = {
  Zap: Zap,
  Sun: Sun,
  Battery: Battery,
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 mb-4">Our Services</h2>
        <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
          Tailored energy solutions designed to meet your specific power requirements.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {SERVICES.map((service) => {
          const Icon = ICON_MAP[service.icon];
          return (
            <div key={service.id} className="bg-white p-10 rounded-3xl border border-zinc-200/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-white mb-8">
                <Icon size={28} />
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 mb-4">{service.title}</h3>
              <p className="text-zinc-600 mb-8 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-3 mb-10">
                {['Premium Grade Panels', 'Maintenance Included', '25-Year Warranty'].map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-zinc-500">
                    <CheckCircle2 size={16} className="text-orange-500" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 border-2 border-zinc-900 rounded-xl font-bold hover:bg-zinc-900 hover:text-white transition-colors">
                Choose Plan
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
