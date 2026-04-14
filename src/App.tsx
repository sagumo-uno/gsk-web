import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Menu,
  X,
  ArrowRight,
  Users,
  Building2,
  Shield,
  CheckCircle2,
  MapPin,
  ClipboardList,
  Home,
  Plane,
  KeyRound,
  BadgeCheck,
  ExternalLink,
} from 'lucide-react';
import Hero from './components/Hero';

const workflowSteps = [
  {
    stage: '01',
    title: 'Pre-Departure',
    desc: 'Destination briefing, cultural orientation, documentation prep',
    Icon: ClipboardList,
  },
  {
    stage: '02',
    title: 'Home Finding',
    desc: 'Virtual & physical property tours, neighborhood selection',
    Icon: Home,
  },
  {
    stage: '03',
    title: 'Arrival Support',
    desc: 'Airport pickup, temporary housing, city orientation tour',
    Icon: Plane,
  },
  {
    stage: '04',
    title: 'Settling In',
    desc: 'Lease signing, utilities setup, school enrollment, banking',
    Icon: KeyRound,
  },
  {
    stage: '05',
    title: 'Integration',
    desc: 'Community connections, ongoing support, lifestyle setup',
    Icon: BadgeCheck,
  },
];

export default function GlobalShiftsKenya() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      title: 'Assignment Management',
      description: 'End-to-end workflow platform for HR teams managing international assignments',
      icon: Building2,
    },
    {
      title: 'Destination Services',
      description: 'Home finding, school search, area orientation, and cultural integration',
      icon: MapPin,
    },
    {
      title: 'Settling-In Services',
      description: 'Banking, utilities, registrations, and complete life setup support',
      icon: Users,
    },
    {
      title: 'Ongoing Support',
      description: '24/7 helpline, cultural training, and continuous assistance throughout the assignment',
      icon: Shield,
    },
  ];

  const features = [
    'Real-time assignment tracking',
    '24/7 assignee support',
    'SLA guarantees',
    'Compliance reporting',
    'Multi-currency invoicing',
    'Dedicated account manager',
  ];

  return (
    <div className="min-h-screen bg-white">
      <nav
        id="nav"
        className={`fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm transition-all duration-300 ${
          isScrolled ? 'nav-scrolled' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex items-center">
                <svg className="w-10 h-10 text-black shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <div className="ml-3">
                  <div className="font-display text-2xl font-bold text-black tracking-tight">Global Shift</div>
                  <div className="text-xs text-gray-600 font-medium tracking-wider">KENYA</div>
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-gray-700 hover:text-amber-600 transition-colors font-medium text-sm">
                Services
              </a>
              <a href="#platform" className="text-gray-700 hover:text-amber-600 transition-colors font-medium text-sm">
                Platform
              </a>
              <a href="#why-us" className="text-gray-700 hover:text-amber-600 transition-colors font-medium text-sm">
                Why Us
              </a>
              <a
                href="https://perched.co.ke/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-600 hover:text-purple-700 transition-colors font-bold text-sm flex items-center gap-1"
              >
                perched
                <ExternalLink className="w-4 h-4" strokeWidth={2} />
              </a>
              <a
                href="#consultation"
                className="btn-primary bg-gradient-to-r from-amber-600 to-amber-500 text-white px-6 py-2.5 rounded-md hover:from-amber-700 hover:to-amber-600 font-medium text-sm shadow-lg shadow-amber-500/30"
              >
                Get Started
              </a>
            </div>

            <button type="button" className="md:hidden text-black" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Menu">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3 border-t border-gray-100 pt-4 animate-fadeIn">
              <a href="#services" className="block text-gray-700 hover:text-black py-2 text-sm" onClick={() => setMobileMenuOpen(false)}>
                Services
              </a>
              <a href="#platform" className="block text-gray-700 hover:text-black py-2 text-sm" onClick={() => setMobileMenuOpen(false)}>
                Platform
              </a>
              <a href="#why-us" className="block text-gray-700 hover:text-black py-2 text-sm" onClick={() => setMobileMenuOpen(false)}>
                Why Us
              </a>
              <a
                href="https://perched.co.ke/"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-purple-600 hover:text-purple-700 py-2 text-sm font-bold"
              >
                perched →
              </a>
              <a
                href="#consultation"
                className="block bg-gradient-to-r from-amber-600 to-amber-500 text-white px-6 py-2.5 rounded-md text-center text-sm shadow-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get Started
              </a>
            </div>
          )}
        </div>
      </nav>

      <Hero />

      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <div className="inline-block text-xs font-medium uppercase tracking-wider mb-4 text-gray-500">HOW IT WORKS</div>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-black mb-6 accent-line">Your Assignment Journey</h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Watch how we transform complex international relocations into seamless transitions
            </p>
          </div>

          <div className="relative mb-20">
            <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-gray-300 mx-12" />

            <div className="grid md:grid-cols-5 gap-8 relative">
              {workflowSteps.map((step) => (
                <div key={step.stage} className="relative">
                  <div className="bg-white rounded-xl p-6 shadow-sm card-hover border-2 border-gray-200 relative z-10">
                    <step.Icon className="w-12 h-12 text-black mb-4 mx-auto" strokeWidth={1.5} />
                    <div className="text-center">
                      <div className="text-xs text-gray-500 font-bold tracking-wider mb-2 uppercase">Stage {step.stage}</div>
                      <h3 className="font-display text-lg font-bold text-black mb-2">{step.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex absolute -top-6 left-1/2 -translate-x-1/2 w-10 h-10 bg-white rounded-full border-4 border-black shadow-lg items-center justify-center z-20">
                    <div className="w-3 h-3 bg-black rounded-full" />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-20 bg-white rounded-xl shadow-xl overflow-hidden border-2 border-gray-200">
              <div className="bg-black p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-white/30" />
                    <div className="w-2.5 h-2.5 rounded-full bg-white/30" />
                    <div className="w-2.5 h-2.5 rounded-full bg-white/30" />
                  </div>
                  <span className="text-white font-semibold text-sm uppercase tracking-wider">Live Assignment Tracker</span>
                </div>
                <div className="text-amber-400 text-xs font-mono flex items-center gap-2 uppercase tracking-wider">
                  <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
                  LIVE
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-start gap-4 mb-8 pb-8 border-b border-gray-100">
                  <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center text-white font-bold text-xl shrink-0">
                    MK
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h4 className="font-display text-2xl font-bold text-black">Maria Kowalski</h4>
                      <span className="bg-black text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                        On Track
                      </span>
                    </div>
                    <p className="text-gray-700 font-medium">Senior Engineer • Tech Corp → Nairobi Office</p>
                    <p className="text-sm text-gray-500 mt-1">Relocating from Warsaw, Poland • Family of 4 (2 children, 1 dog)</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border-l-4 border-black">
                    <CheckCircle2 className="w-6 h-6 text-black shrink-0" strokeWidth={2} />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-black text-sm">Pre-departure orientation completed</div>
                      <div className="text-xs text-gray-600">Cultural briefing, safety guidelines, Kenya basics • Nov 15</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border-l-4 border-black">
                    <CheckCircle2 className="w-6 h-6 text-black shrink-0" strokeWidth={2} />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-black text-sm">Property secured in Karen</div>
                      <div className="text-xs text-gray-600">4-bed house • International school nearby • Pet-friendly • Nov 28</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
                    <div className="w-6 h-6 rounded-full border-4 border-amber-500 border-t-transparent animate-spin shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-black text-sm">Airport pickup & temporary housing</div>
                      <div className="text-xs text-gray-600">Arriving Dec 12 • Serviced apartment in Westlands • 10 days</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-white rounded-lg border-l-4 border-gray-200">
                    <div className="w-6 h-6 rounded-full border-4 border-gray-300 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-gray-600 text-sm">School enrollment & pet clearance</div>
                      <div className="text-xs text-gray-500">Scheduled for Dec 13-15 • Documents ready</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-white rounded-lg border-l-4 border-gray-200">
                    <div className="w-6 h-6 rounded-full border-4 border-gray-300 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-gray-600 text-sm">Move-in & utilities activation</div>
                      <div className="text-xs text-gray-500">Planned for Dec 20 • Furniture delivery coordinated</div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between text-sm mb-3">
                    <span className="text-gray-700 font-semibold uppercase tracking-wider text-xs">Overall Progress</span>
                    <span className="text-black font-bold text-lg">45%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-black rounded-full progress-bar" style={{ width: '45%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <div className="inline-block text-xs font-medium uppercase tracking-wider mb-4 text-gray-500">
              INTERNATIONAL RELOCATION SERVICES
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-black mb-6 accent-line">Settling Your International Staff</h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Reliable, responsive, and highly recommended. Comprehensive expatriate support services from pre-arrival to full integration in
              Kenya
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="card-hover bg-white rounded-xl p-8 border-2 border-gray-200 hover:border-gray-400 transition-all"
              >
                <div className="w-10 h-10 text-black mb-6">
                  <service.icon className="w-10 h-10" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl font-bold text-black mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="platform" className="py-24 md:py-32 bg-black text-white relative overflow-hidden">
        <div className="minimal-pattern absolute inset-0 opacity-5" aria-hidden />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-block border border-white/20 bg-white/5 px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider">
                POWERED BY TECHNOLOGY
              </div>
              <h2 className="font-display text-4xl md:text-6xl font-bold accent-line">
                One Platform.
                <br />
                Complete Control.
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                Our proprietary platform gives HR teams real-time visibility into every assignment, from initial request to successful
                integration.
              </p>
              <ul className="space-y-4">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-white shrink-0" strokeWidth={2} />
                    <span className="text-gray-200 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#consultation"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-600 to-orange-600 text-white px-8 py-4 rounded-md hover:from-amber-700 hover:to-orange-700 font-semibold text-sm uppercase tracking-wider shadow-xl"
              >
                Request Demo
                <ArrowRight className="w-5 h-5" strokeWidth={2} />
              </a>
            </div>

            <div className="relative">
              <div className="bg-white rounded-xl shadow-2xl overflow-hidden border-2 border-gray-200">
                <div className="bg-black p-4 flex items-center gap-2">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-white/30" />
                    <div className="w-3 h-3 rounded-full bg-white/30" />
                    <div className="w-3 h-3 rounded-full bg-white/30" />
                  </div>
                  <div className="flex-1 text-center text-white font-medium text-sm uppercase tracking-wider">Assignment Dashboard</div>
                </div>
                <div className="p-6 space-y-4 bg-gray-50">
                  <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-black">
                    <div className="flex items-center justify-between mb-2 gap-2">
                      <span className="font-semibold text-black text-sm">John Smith - Nairobi</span>
                      <span className="text-xs bg-black text-white px-2 py-1 rounded uppercase tracking-wider shrink-0">Active</span>
                    </div>
                    <div className="text-xs text-gray-600">Housing secured • School enrolled • Work permit approved</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-amber-500">
                    <div className="flex items-center justify-between mb-2 gap-2">
                      <span className="font-semibold text-black text-sm">Sarah Johnson - Mombasa</span>
                      <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded uppercase tracking-wider shrink-0">
                        In Progress
                      </span>
                    </div>
                    <div className="text-xs text-gray-600">Viewing homes this week • Pet transport scheduled</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-gray-300">
                    <div className="flex items-center justify-between mb-2 gap-2">
                      <span className="font-semibold text-black text-sm">Michael Chen - Nairobi</span>
                      <span className="text-xs bg-gray-200 text-gray-800 px-2 py-1 rounded uppercase tracking-wider shrink-0">
                        Pre-arrival
                      </span>
                    </div>
                    <div className="text-xs text-gray-600">Destination briefing completed • Arrival: Dec 20</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="why-us" className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl md:text-6xl font-bold text-black mb-6 accent-line">Why Global Shift Kenya?</h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              We specialize in settling international staff in Kenya. Our focus is singular: smooth transitions from anywhere in the world into
              East Africa&apos;s business hub.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl border-2 border-gray-200 card-hover hover:border-gray-400 transition-all text-center">
              <MapPin className="w-12 h-12 text-black mx-auto mb-6" strokeWidth={1.5} />
              <h3 className="font-display text-xl font-bold text-black mb-4">Local Expertise</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Deep knowledge of Nairobi, Mombasa, and emerging markets across Kenya. We know the neighborhoods, schools, and communities that
                matter.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border-2 border-gray-200 card-hover hover:border-gray-400 transition-all text-center">
              <svg className="w-12 h-12 text-black mx-auto mb-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <h3 className="font-display text-xl font-bold text-black mb-4">Global Standards</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Enterprise-grade processes, SLAs, and reporting that meet international corporate requirements. Trusted by Fortune 500 companies.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border-2 border-gray-200 card-hover hover:border-gray-400 transition-all text-center">
              <Users className="w-12 h-12 text-black mx-auto mb-6" strokeWidth={1.5} />
              <h3 className="font-display text-xl font-bold text-black mb-4">Personal Touch</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Every assignee gets a dedicated coordinator who&apos;s available 24/7. We treat your employees like our own family members.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="consultation" className="py-24 md:py-32 bg-gray-50 scroll-mt-28">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="inline-block text-xs font-medium uppercase tracking-wider mb-4 text-gray-500">GET STARTED</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-black mb-6 accent-line">Book Your Relocation Consultation</h2>
          <p className="text-lg text-gray-600 mb-8">
            Start your journey to Kenya with a personalized consultation. Our team will assess your needs and outline a tailored relocation plan.
          </p>
          <a
            href="mailto:globalshiftskenya@sagumo.com"
            className="btn-primary inline-flex bg-gradient-to-r from-amber-600 to-orange-600 text-white px-8 py-4 rounded-md hover:from-amber-700 hover:to-orange-700 font-semibold text-sm uppercase tracking-wider shadow-xl"
          >
            Email to schedule
          </a>
        </div>
      </section>

      <section id="contact" className="py-24 md:py-32 bg-black text-white relative overflow-hidden">
        <div className="minimal-pattern absolute inset-0 opacity-5" aria-hidden />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">Ready to Bring Your Team to Kenya?</h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Join 150+ global companies who trust us with their international assignments to East Africa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#consultation"
              className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-8 py-4 rounded-md hover:from-amber-700 hover:to-orange-700 transition-all font-semibold uppercase tracking-wider text-sm shadow-xl"
            >
              Book Consultation
            </a>
            <a
              href="tel:+254721223887"
              className="border-2 border-white text-white px-8 py-4 rounded-md hover:bg-white hover:text-black transition-all font-semibold uppercase tracking-wider text-sm"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-white text-gray-600 py-16 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <svg className="w-8 h-8 text-black shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <div className="font-display text-lg font-bold text-black">Global Shift Kenya</div>
              </div>
              <p className="text-sm text-gray-600">
                Settling international staff in Kenya. Specialized in global-to-Kenya corporate relocations.
              </p>
            </div>

            <div>
              <h4 className="text-black font-semibold mb-4 uppercase tracking-wider text-xs">Services</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#services" className="hover:text-black transition-colors">
                    Assignment Management
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-black transition-colors">
                    Destination Services
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-black transition-colors">
                    Settling-In Services
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-black transition-colors">
                    Ongoing Support
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-black font-semibold mb-4 uppercase tracking-wider text-xs">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#why-us" className="hover:text-black transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#platform" className="hover:text-black transition-colors">
                    Platform
                  </a>
                </li>
                <li>
                  <a href="https://perched.co.ke/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 font-semibold">
                    perched (Digital Nomads)
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-black transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-black font-semibold mb-4 uppercase tracking-wider text-xs">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>Nairobi, Kenya</li>
                <li>
                  <a href="mailto:globalshiftskenya@sagumo.com" className="hover:text-black transition-colors">
                    globalshiftskenya@sagumo.com
                  </a>
                </li>
                <li>+254 721 223 887</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} Global Shift Kenya. A{' '}
              <a href="https://sagumo.com" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">
                Sagumo
              </a>{' '}
              Company.
            </p>
            <div className="flex flex-wrap gap-6 text-sm">
              <Link to="/itinerary" className="hover:text-black transition-colors">
                Assignee itinerary
              </Link>
              <a href="#" className="hover:text-black transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-black transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
