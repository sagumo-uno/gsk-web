import { Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-600 to-orange-500 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div className="font-display text-lg font-bold text-white">Global Shifts Kenya</div>
            </div>
            <p className="text-sm">Bringing international talent to Kenya. Specialized in global-to-Kenya relocations.</p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Assignment Management</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Destination Services</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Settling-In Services</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Ongoing Support</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#why-us" className="hover:text-amber-400 transition-colors">About Us</a></li>
              <li><a href="#platform" className="hover:text-amber-400 transition-colors">Platform</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>Nairobi, Kenya</li>
              <li>hello@globalshiftskenya.com</li>
              <li>+254 700 000 000</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">© 2024 Global Shifts Kenya. A Sagumo Company.</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}



