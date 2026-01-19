import { useState } from 'react';
import { ChevronLeft, ChevronRight, Users, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VEHICLES } from '@/constants/services';

export default function FleetShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handlePrevious = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev === 0 ? VEHICLES.length - 1 : prev - 1));
    setTimeout(() => setIsTransitioning(false), 600);
  };

  const handleNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev === VEHICLES.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsTransitioning(false), 600);
  };

  const currentVehicle = VEHICLES[currentIndex];

  return (
    <section 
      id="fleet" 
      className="px-4 sm:px-6 lg:px-8 bg-black"
      style={{ paddingTop: '120px', paddingBottom: '120px' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Category Label */}
        <div className="text-center mb-6">
          <p className="text-luxury-gold text-xs font-semibold tracking-[0.3em] uppercase">
            {currentVehicle.category}
          </p>
        </div>

        {/* Vehicle Name */}
        <div className="text-center mb-20">
          <h2 
            key={`title-${currentIndex}`}
            className="font-display text-6xl md:text-7xl lg:text-8xl text-white tracking-tight animate-stagger-reveal"
          >
            {currentVehicle.name}
          </h2>
        </div>

        {/* Image Slider with Navigation Arrows */}
        <div className="relative mb-20 group">
          {/* Previous Arrow */}
          <button
            onClick={handlePrevious}
            disabled={isTransitioning}
            className="absolute left-8 top-1/2 -translate-y-1/2 z-10 w-16 h-16 flex items-center justify-center backdrop-blur-sm luxury-glow transition-all duration-500 opacity-0 group-hover:opacity-100 disabled:opacity-30"
            style={{
              border: '0.5px solid rgba(207, 181, 59, 0.3)',
              background: 'rgba(5, 5, 5, 0.4)',
            }}
            aria-label="Previous vehicle"
          >
            <ChevronLeft className="w-6 h-6 text-luxury-gold" />
          </button>

          {/* Vehicle Image */}
          <div className="relative h-[450px] md:h-[550px] lg:h-[650px] overflow-hidden">
            <img
              key={`image-${currentIndex}`}
              src={currentVehicle.image}
              alt={currentVehicle.name}
              className="w-full h-full object-cover animate-stagger-reveal"
              style={{
                filter: 'contrast(1.1) saturate(0.7)',
              }}
            />
            <div 
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.8) 100%)',
              }}
            />
            {/* Gold highlight overlay */}
            <div 
              className="absolute inset-0 opacity-10"
              style={{
                background: 'radial-gradient(circle at 50% 50%, rgba(207, 181, 59, 0.3) 0%, transparent 70%)',
              }}
            />
          </div>

          {/* Next Arrow */}
          <button
            onClick={handleNext}
            disabled={isTransitioning}
            className="absolute right-8 top-1/2 -translate-y-1/2 z-10 w-16 h-16 flex items-center justify-center backdrop-blur-sm luxury-glow transition-all duration-500 opacity-0 group-hover:opacity-100 disabled:opacity-30"
            style={{
              border: '0.5px solid rgba(207, 181, 59, 0.3)',
              background: 'rgba(5, 5, 5, 0.4)',
            }}
            aria-label="Next vehicle"
          >
            <ChevronRight className="w-6 h-6 text-luxury-gold" />
          </button>
        </div>

        {/* Quick Stats */}
        <div 
          key={`stats-${currentIndex}`}
          className="flex items-center justify-center gap-16 mb-14 animate-stagger-reveal"
          style={{ animationDelay: '200ms' }}
        >
          <div className="flex items-center gap-4">
            <Users className="w-5 h-5 text-luxury-gold" />
            <span className="text-white text-sm font-light tracking-wide">
              {currentVehicle.capacity} Passengers
            </span>
          </div>
          <div 
            className="h-8"
            style={{ 
              width: '0.5px',
              background: 'rgba(207, 181, 59, 0.3)',
            }}
          />
          <div className="flex items-center gap-4">
            <Briefcase className="w-5 h-5 text-luxury-gold" />
            <span className="text-white text-sm font-light tracking-wide">
              {currentVehicle.luggage} Luggage
            </span>
          </div>
        </div>

        {/* Amenities Grid */}
        <div 
          key={`amenities-${currentIndex}`}
          className="flex flex-wrap items-center justify-center gap-4 mb-24 animate-stagger-reveal"
          style={{ animationDelay: '300ms' }}
        >
          {currentVehicle.amenities.map((amenity, index) => (
            <button
              key={index}
              className="px-8 py-3 luxury-glow text-white text-xs font-light tracking-wider uppercase transition-all duration-500"
              style={{
                border: '0.5px solid rgba(255, 255, 255, 0.2)',
              }}
            >
              {amenity}
            </button>
          ))}
        </div>

        {/* CTA Section */}
        <div 
          key={`cta-${currentIndex}`}
          className="flex flex-col md:flex-row items-center justify-between gap-12 max-w-5xl mx-auto animate-stagger-reveal"
          style={{ animationDelay: '400ms' }}
        >
          {/* Pricing */}
          <div className="text-center md:text-left">
            <p className="text-white/40 text-xs tracking-[0.15em] uppercase mb-4">Starting rate</p>
            <p className="text-white text-5xl md:text-6xl font-display font-bold tracking-tight">
              ${currentVehicle.hourlyRate}
              <span className="text-xl text-white/40 font-light tracking-wide">/hour</span>
            </p>
          </div>

          {/* Reserve Button */}
          <Button
            size="lg"
            className="luxury-glow bg-luxury-gold hover:bg-luxury-gold-dark text-black font-semibold text-base tracking-wide uppercase px-16 py-7 transition-all duration-500 hover:scale-105"
            style={{
              borderRadius: 0,
            }}
          >
            Reserve Now
          </Button>
        </div>

        {/* Navigation Dots */}
        <div className="flex items-center justify-center gap-3 mt-20">
          {VEHICLES.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                if (!isTransitioning && index !== currentIndex) {
                  setIsTransitioning(true);
                  setCurrentIndex(index);
                  setTimeout(() => setIsTransitioning(false), 600);
                }
              }}
              style={{
                height: '0.5px',
                borderRadius: 0,
              }}
              className={`transition-all duration-500 ${
                index === currentIndex
                  ? 'bg-luxury-gold w-16'
                  : 'bg-white/20 w-10 hover:bg-white/40'
              }`}
              aria-label={`View ${VEHICLES[index].name}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
