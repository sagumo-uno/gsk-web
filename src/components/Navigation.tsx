import { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-orange-500 rounded-lg flex items-center justify-center">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-stone-900">Global Shifts</div>
              <div className="text-xs text-stone-600 font-light tracking-wider">KENYA</div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-stone-700 hover:text-amber-600 transition-colors font-medium">Services</a>
            <a href="#platform" className="text-stone-700 hover:text-amber-600 transition-colors font-medium">Platform</a>
            <a href="#why-us" className="text-stone-700 hover:text-amber-600 transition-colors font-medium">Why Us</a>
            <a href="#contact" className="btn-primary bg-amber-600 text-white px-6 py-2.5 rounded-lg hover:bg-amber-700 font-medium">
              Get Started
            </a>
          </div>
          
          <button 
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3 animate-fadeIn">
            <a href="#services" className="block text-stone-700 hover:text-amber-600 py-2">Services</a>
            <a href="#platform" className="block text-stone-700 hover:text-amber-600 py-2">Platform</a>
            <a href="#why-us" className="block text-stone-700 hover:text-amber-600 py-2">Why Us</a>
            <a href="#contact" className="block bg-amber-600 text-white px-6 py-2.5 rounded-lg text-center">Get Started</a>
          </div>
        )}
      </div>
    </nav>
  );
}



