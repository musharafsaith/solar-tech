import { Phone, Mail, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-8">Get In Touch</h2>
            <p className="text-lg text-zinc-600 mb-12">
              Have questions about solar? Our team is ready to help you navigate the process.
            </p>

            <form className="space-y-6 bg-white p-8 md:p-12 rounded-[40px] shadow-sm border border-zinc-200/50">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-900 uppercase tracking-wider">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-900 uppercase tracking-wider">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-zinc-900 uppercase tracking-wider">Property Address</label>
                <input 
                  type="text" 
                  placeholder="123 Street, City" 
                  className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-zinc-900 uppercase tracking-wider">How can we help?</label>
                <textarea 
                  rows={4} 
                  placeholder="Tell us about your home and energy needs..." 
                  className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:border-orange-500 transition-colors resize-none"
                ></textarea>
              </div>
              <button className="w-full bg-orange-500 text-white py-5 rounded-2xl font-bold text-lg hover:bg-orange-600 transition-all active:scale-95">
                Send Message
              </button>
            </form>
          </div>

          <div className="space-y-12 h-full flex flex-col">
            <div className="grid sm:grid-cols-2 gap-8">
              {[
                { icon: <Phone size={24} />, title: 'Call us', detail: '+1 (234) 567-890' },
                { icon: <Mail size={24} />, title: 'Email us', detail: 'hello@example.com' },
                { icon: <MapPin size={24} />, title: 'Location', detail: '123 Solar St, Energy City' }
              ].map((item, i) => (
                <div key={i} className="flex flex-col gap-3">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-orange-500 border border-zinc-200/50 shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900">{item.title}</h4>
                    <p className="text-zinc-500 text-sm">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Google Map Mockup */}
            <div className="flex-grow min-h-[400px] rounded-[40px] overflow-hidden grayscale brightness-90 relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106322.28254425713!2d-117.868779!3d33.610534!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80d93f350c3ca8a1%3A0xc33a187e14fb58f2!2sIrvine%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border-[1px] border-zinc-200/50 rounded-[40px]"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
