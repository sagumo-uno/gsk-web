import { CheckCircle2, ArrowRight } from 'lucide-react';

const features = [
  "Real-time assignment tracking",
  "24/7 assignee support",
  "SLA guarantees",
  "Compliance reporting",
  "Multi-currency invoicing",
  "Dedicated account manager"
];

export default function PlatformSection() {
  return (
    <section id="platform" className="py-20 md:py-32 bg-stone-900 text-white relative overflow-hidden">
      <div className="pattern-dots absolute inset-0 opacity-10"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block bg-amber-600 text-white px-4 py-2 rounded-full text-sm font-medium">
              POWERED BY TECHNOLOGY
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              One Platform.<br/>
              Complete Control.
            </h2>
            <p className="text-stone-300 text-lg leading-relaxed">
              Our proprietary platform gives HR teams real-time visibility into every assignment, from initial request to successful integration. No more juggling multiple vendors or losing track of details.
            </p>
            <ul className="space-y-4">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0" />
                  <span className="text-stone-200">{feature}</span>
                </li>
              ))}
            </ul>
            <a href="#contact" className="inline-flex items-center gap-2 bg-amber-600 text-white px-8 py-4 rounded-lg hover:bg-amber-700 transition-colors font-semibold">
              Request Demo
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
          
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-4 flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-white/30"></div>
                  <div className="w-3 h-3 rounded-full bg-white/30"></div>
                  <div className="w-3 h-3 rounded-full bg-white/30"></div>
                </div>
                <div className="flex-1 text-center text-white font-medium text-sm">
                  Assignment Dashboard
                </div>
              </div>
              <div className="p-6 space-y-4 bg-stone-50">
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-green-500">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-stone-900">John Smith - Nairobi</span>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Active</span>
                  </div>
                  <div className="text-sm text-stone-600">Housing secured • School enrolled • Work permit approved</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-amber-500">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-stone-900">Sarah Johnson - Mombasa</span>
                    <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded">In Progress</span>
                  </div>
                  <div className="text-sm text-stone-600">Viewing homes this week • Pet transport scheduled</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-500">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-stone-900">Michael Chen - Nairobi</span>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">Pre-arrival</span>
                  </div>
                  <div className="text-sm text-stone-600">Destination briefing completed • Arrival: Dec 20</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



