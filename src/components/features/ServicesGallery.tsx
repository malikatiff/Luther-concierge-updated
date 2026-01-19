import { Plane, Briefcase, Sparkles, Clock } from 'lucide-react';
import { SERVICES } from '@/constants/services';

const iconMap: { [key: string]: any } = {
  plane: Plane,
  briefcase: Briefcase,
  sparkles: Sparkles,
  clock: Clock,
};

export default function ServicesGallery() {
  return (
    <section 
      id="services" 
      className="px-4 sm:px-6 lg:px-8 bg-luxury-black"
      style={{ paddingTop: '120px', paddingBottom: '120px' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24 animate-stagger-reveal">
          <p className="text-xs tracking-[0.3em] text-luxury-gold uppercase mb-6">
            Exceptional Services
          </p>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-white mb-6">
            Curated Experiences
          </h2>
          <p className="text-white/50 text-base max-w-2xl mx-auto leading-relaxed" style={{ letterSpacing: '0.02em' }}>
            Tailored luxury transportation solutions for every occasion
          </p>
        </div>

        <div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          style={{ gap: '48px' }}
        >
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={service.id}
                className="glass-panel group luxury-glow transition-all duration-500 animate-stagger-reveal"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  padding: '56px',
                }}
              >
                <div className="flex items-start space-x-8">
                  <div className="flex-shrink-0">
                    <div 
                      className="w-20 h-20 flex items-center justify-center transition-all duration-500 group-hover:scale-110"
                      style={{ 
                        border: '0.5px solid rgba(207, 181, 59, 0.3)',
                      }}
                    >
                      <Icon className="w-8 h-8 text-luxury-gold" />
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="font-display text-2xl md:text-3xl text-white mb-6 tracking-tight">
                      {service.name}
                    </h3>
                    <p className="text-white/60 mb-8 leading-relaxed text-sm" style={{ letterSpacing: '0.01em', lineHeight: '1.9' }}>
                      {service.description}
                    </p>
                    <ul className="space-y-4">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-xs text-white/50 tracking-wide">
                          <span className="w-1 h-1 bg-luxury-gold mr-4 flex-shrink-0" style={{ borderRadius: 0 }} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
