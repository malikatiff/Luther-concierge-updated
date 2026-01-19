import { useState } from 'react';
import Header from '@/components/layout/Header';
import ThreeBackground from '@/components/features/ThreeBackground';
import LutherVoiceAgent from '@/components/features/LutherVoiceAgent';
import ServicesGallery from '@/components/features/ServicesGallery';
import FleetShowcase from '@/components/features/FleetShowcase';
import BookingForm from '@/components/features/BookingForm';
import { BookingData } from '@/types';

export default function HomePage() {
  const [bookingData, setBookingData] = useState<Partial<BookingData>>({});

  return (
    <div className="min-h-screen bg-luxury-black">
      <Header />

      {/* Hero Section with 3D Background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <ThreeBackground />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
              Luxury
              <span className="block text-luxury-gold">Redefined</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              Experience unparalleled elegance with our premium black car concierge service. 
              Where sophistication meets seamless transportation.
            </p>
          </div>

          {/* Luther Voice Agent */}
          <div className="animate-fade-in" style={{ animationDelay: '300ms' }}>
            <LutherVoiceAgent onBookingUpdate={setBookingData} />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-10">
          <div className="w-6 h-10 border-2 border-luxury-gold/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-luxury-gold rounded-full" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <ServicesGallery />

      {/* Fleet Section */}
      <FleetShowcase />

      {/* Booking Form Section */}
      <section id="booking" className="py-24 px-4 sm:px-6 lg:px-8 bg-luxury-black">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-luxury-gold mb-4">
              Manual Booking
            </h2>
            <p className="text-white/70 text-lg">
              Prefer to book yourself? Use our streamlined reservation form
            </p>
          </div>

          <BookingForm initialData={bookingData} />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-luxury-gray-dark/50 backdrop-blur-sm border-t border-luxury-gold/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-display text-2xl text-luxury-gold mb-4">ELITE</h3>
              <p className="text-white/60 text-sm">
                Premium black car concierge service delivering luxury transportation experiences since 2020.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#services" className="text-white/60 hover:text-luxury-gold text-sm transition-colors">Services</a></li>
                <li><a href="#fleet" className="text-white/60 hover:text-luxury-gold text-sm transition-colors">Fleet</a></li>
                <li><a href="#booking" className="text-white/60 hover:text-luxury-gold text-sm transition-colors">Book Now</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>+1 (234) 567-890</li>
                <li>concierge@elite.com</li>
                <li>Available 24/7</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-luxury-gold/10 pt-8 text-center text-white/40 text-sm">
            © 2026 Elite Black Car Concierge. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
