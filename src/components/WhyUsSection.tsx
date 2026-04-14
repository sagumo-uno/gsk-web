import { MapPin, Globe, Users } from 'lucide-react';

const benefits = [
  {
    icon: MapPin,
    title: "Local Expertise",
    description: "Deep knowledge of Nairobi, Mombasa, and emerging markets across Kenya. We know the neighborhoods, schools, and communities that matter."
  },
  {
    icon: Globe,
    title: "Global Standards",
    description: "Enterprise-grade processes, SLAs, and reporting that meet international corporate requirements. Trusted by Fortune 500 companies."
  },
  {
    icon: Users,
    title: "Personal Touch",
    description: "Every assignee gets a dedicated coordinator who's available 24/7. We treat your employees like our own family members."
  }
];

export default function WhyUsSection() {
  return (
    <section id="why-us" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-900 mb-6">
            Why Global Shifts Kenya?
          </h2>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            We're specialists in bringing international talent to Kenya. Our focus is singular: smooth transitions from anywhere in the world into East Africa's business hub.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            const gradientClasses = [
              "from-green-500 to-green-600",
              "from-amber-500 to-orange-500",
              "from-blue-500 to-blue-600"
            ];
            
            return (
              <div key={index} className="text-center space-y-4">
                <div className={`w-20 h-20 bg-gradient-to-br ${gradientClasses[index]} rounded-2xl flex items-center justify-center mx-auto`}>
                  <IconComponent className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-display text-2xl font-bold text-stone-900">{benefit.title}</h3>
                <p className="text-stone-600">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}



