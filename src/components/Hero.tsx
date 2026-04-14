import { ArrowRight, Check } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-24 md:pt-44 md:pb-32 overflow-hidden bg-white">
      <div className="minimal-pattern absolute inset-0 opacity-30" aria-hidden />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-300 px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider text-amber-800 animate-fadeIn">
              <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
              International Relocations to Kenya
            </div>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-black leading-[1.1] animate-fadeInUp">
              Settling Your
              <br />
              International
              <br />
              <span className="relative inline-block">
                Staff in Kenya
                <span className="absolute bottom-2 left-0 w-full h-3 bg-gradient-to-r from-amber-300 to-orange-300 -z-10" />
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed animate-fadeInUp animation-delay-200 max-w-xl">
              Comprehensive relocation and expatriate support services for your international assignees and their
              families moving to Kenya. From pre-arrival to full integration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fadeInUp animation-delay-300">
              <a
                href="#consultation"
                className="btn-primary bg-gradient-to-r from-amber-600 to-orange-600 text-white px-8 py-4 rounded-md hover:from-amber-700 hover:to-orange-700 font-semibold flex items-center justify-center gap-2 group text-sm uppercase tracking-wide shadow-xl shadow-amber-500/30"
              >
                Book Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
              </a>
              <a
                href="#platform"
                className="border-2 border-black text-black px-8 py-4 rounded-md hover:bg-black hover:text-white transition-all font-semibold text-sm uppercase tracking-wide text-center"
              >
                View Platform
              </a>
            </div>
          </div>

          <div className="relative animate-fadeIn animation-delay-400">
            <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl blur opacity-25" />
            <div className="relative bg-white rounded-xl border-2 border-gray-200 shadow-xl p-8 space-y-6">
              <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Active Assignments</div>
                  <div className="text-5xl font-display font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                    7
                  </div>
                </div>
                <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center shadow-lg">
                  <Check className="w-8 h-8 text-white" strokeWidth={2} />
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 font-medium">Avg. Setup Time</span>
                  <span className="font-bold text-black">7 days</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 font-medium">Client Satisfaction</span>
                  <span className="font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                    98.5%
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 font-medium">Corporate Clients</span>
                  <span className="font-bold text-black">150+</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 font-medium">Countries Served</span>
                  <span className="font-bold text-black">45+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
