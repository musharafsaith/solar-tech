export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-orange-100 rounded-full mix-blend-multiply opacity-70 filter blur-3xl animate-blob"></div>
            <img 
              src="https://images.unsplash.com/photo-1559302331-482d8c973523?q=80&w=2070&auto=format&fit=crop" 
              alt="Installation Team"
              className="relative rounded-[40px] shadow-2xl z-10 w-full aspect-[4/3] object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -right-8 bg-zinc-900 text-white p-8 rounded-3xl shadow-xl z-20 hidden md:block">
              <p className="text-4xl font-bold mb-1">15+</p>
              <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest leading-tight">
                Years of <br /> Experience
              </p>
            </div>
          </div>

          <div>
            <span className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-4 block">About SolarTech</span>
            <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6 leading-tight">
              Pioneering Sustainable <br /> Energy for Your Home
            </h2>
            <p className="text-lg text-zinc-600 mb-8 leading-relaxed">
              We started with a simple mission: to make solar energy accessible and affordable for every homeowner. Our expert team handles everything from consultation to panel activation.
            </p>
            <div className="space-y-6">
              {[
                { title: 'Certified Engineers', text: 'Our team consists of industry veterans with decade-long expertise.' },
                { title: 'Customer First', text: 'We prioritize your needs and design systems that maximize your savings.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center font-bold text-orange-500">
                    0{i+1}
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 mb-1">{item.title}</h4>
                    <p className="text-zinc-500 text-sm leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
