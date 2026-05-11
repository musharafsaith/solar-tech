import { motion } from 'motion/react';
import { Menu, X, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      id="header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className={`text-2xl font-bold tracking-tighter ${isScrolled ? 'text-zinc-900' : 'text-white'}`}>
          SOLAR<span className="text-orange-500">TECH</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {['Benefits', 'Services', 'Process', 'Testimonials', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className={`text-sm font-medium transition-colors hover:text-orange-500 ${
                isScrolled ? 'text-zinc-600' : 'text-white/90'
              }`}
            >
              {item}
            </a>
          ))}
          <a 
            href="tel:+1234567890" 
            className="flex items-center gap-2 bg-orange-500 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-orange-600 transition-all active:scale-95 shadow-lg shadow-orange-500/20"
          >
            <Phone size={16} />
            CALL NOW
          </a>
        </nav>

        <button 
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={isScrolled ? 'text-zinc-900' : 'text-white'} />
          ) : (
            <Menu className={isScrolled ? 'text-zinc-900' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white border-t border-zinc-100 p-6 flex flex-col gap-4 shadow-xl md:hidden"
        >
          {['Benefits', 'Services', 'About', 'Process', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-zinc-900 border-b border-zinc-50 pb-2"
            >
              {item}
            </a>
          ))}
          <a 
            href="tel:+1234567890" 
            className="flex items-center justify-center gap-2 bg-orange-500 text-white p-4 rounded-xl font-bold"
          >
            <Phone size={20} />
            CALL NOW
          </a>
        </motion.div>
      )}
    </header>
  );
}
