import { Building2, MapPin, Users, Shield } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
}

const services: Service[] = [
  {
    title: "Assignment Management",
    description: "End-to-end workflow platform for HR teams managing international assignments",
    icon: Building2
  },
  {
    title: "Destination Services",
    description: "Home finding, school search, area orientation, and cultural integration",
    icon: MapPin
  },
  {
    title: "Settling-In Services",
    description: "Banking, utilities, registrations, and complete life setup support",
    icon: Users
  },
  {
    title: "Ongoing Support",
    description: "24/7 helpline, cultural training, and continuous assistance throughout the assignment",
    icon: Shield
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block text-amber-600 font-semibold mb-4 tracking-wider text-sm">INTERNATIONAL RELOCATION SERVICES</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-900 mb-6">
            Everything Your Global Teams Need
          </h2>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            From pre-departure to full integration in Kenya, we handle every aspect of your international employee relocations
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={index}
                className="card-hover bg-stone-50 rounded-2xl p-8 border border-stone-200"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center mb-6">
                  <IconComponent className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-display text-2xl font-bold text-stone-900 mb-3">{service.title}</h3>
                <p className="text-stone-600 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}



