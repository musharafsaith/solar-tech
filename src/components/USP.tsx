import { Shield, Sparkles, TrendingUp } from 'lucide-react';

const USPs = [
  {
    icon: <TrendingUp className="text-orange-500" size={32} />,
    title: 'Great ROI',
    description: 'Pay back your investment in as little as 3-5 years through utility savings.'
  },
  {
    icon: <Shield className="text-orange-500" size={32} />,
    title: 'Sustainability',
    description: 'Reduce your carbon footprint and contribute to a greener future today.'
  },
  {
    icon: <Sparkles className="text-orange-500" size={32} />,
    title: 'Top Efficiency',
    description: 'We use the latest Tier-1 solar technology for maximum energy harvest.'
  }
];

export default function USP() {
  return (
    <section id="benefits" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          {USPs.map((usp, index) => (
            <div key={index} className="flex flex-col items-center text-center p-8 rounded-3xl hover:bg-zinc-50 transition-colors group">
              <div className="mb-6 p-4 bg-orange-50 rounded-2xl group-hover:bg-orange-100 transition-colors">
                {usp.icon}
              </div>
              <h3 className="text-xl font-bold text-zinc-900 mb-4">{usp.title}</h3>
              <p className="text-zinc-600 leading-relaxed">
                {usp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
