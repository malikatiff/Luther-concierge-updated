import { Phone, Mail } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-luxury-black/80 backdrop-blur-md border-b border-luxury-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <h1 className="font-display text-2xl font-bold text-luxury-gold tracking-tight">
              ELITE
            </h1>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-sm font-medium text-white/80 hover:text-luxury-gold transition-colors">
              Services
            </a>
            <a href="#fleet" className="text-sm font-medium text-white/80 hover:text-luxury-gold transition-colors">
              Fleet
            </a>
            <a href="#booking" className="text-sm font-medium text-white/80 hover:text-luxury-gold transition-colors">
              Book Now
            </a>
          </nav>

          <div className="flex items-center space-x-6">
            <a href="tel:+1234567890" className="hidden lg:flex items-center text-sm text-white/80 hover:text-luxury-gold transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              +1 (234) 567-890
            </a>
            <a href="mailto:concierge@elite.com" className="hidden lg:flex items-center text-sm text-white/80 hover:text-luxury-gold transition-colors">
              <Mail className="w-4 h-4 mr-2" />
              Contact
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
