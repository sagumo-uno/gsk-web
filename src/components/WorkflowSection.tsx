import type { LucideIcon } from 'lucide-react';
import { BadgeCheck, CheckCircle2, ClipboardList, Home, KeyRound, Plane } from 'lucide-react';

const workflowSteps: {
  stage: string;
  title: string;
  desc: string;
  Icon: LucideIcon;
  color: string;
  delay: string;
}[] = [
  {
    stage: '01',
    title: 'Pre-Departure',
    desc: 'Destination briefing, cultural orientation, documentation prep',
    Icon: ClipboardList,
    color: 'from-blue-500 to-blue-600',
    delay: '0s',
  },
  {
    stage: '02',
    title: 'Home Finding',
    desc: 'Virtual & physical property tours, neighborhood selection',
    Icon: Home,
    color: 'from-amber-500 to-amber-600',
    delay: '0.2s',
  },
  {
    stage: '03',
    title: 'Arrival Support',
    desc: 'Airport pickup, temporary housing, city orientation tour',
    Icon: Plane,
    color: 'from-purple-500 to-purple-600',
    delay: '0.4s',
  },
  {
    stage: '04',
    title: 'Settling In',
    desc: 'Lease signing, utilities setup, school enrollment, banking',
    Icon: KeyRound,
    color: 'from-orange-500 to-orange-600',
    delay: '0.6s',
  },
  {
    stage: '05',
    title: 'Integration',
    desc: 'Community connections, ongoing support, lifestyle setup',
    Icon: BadgeCheck,
    color: 'from-green-500 to-green-600',
    delay: '0.8s',
  },
];

export default function WorkflowSection() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-stone-100 to-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block text-amber-600 font-semibold mb-4 tracking-wider text-sm">HOW IT WORKS</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-900 mb-6">Your Assignment Journey</h2>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            Watch how we transform complex international relocations into seamless transitions
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-amber-200 via-amber-400 to-green-500 mx-12" />

          <div className="grid md:grid-cols-5 gap-8 relative">
            {workflowSteps.map((step, index) => (
              <div key={index} className="relative animate-fadeInUp" style={{ animationDelay: step.delay }}>
                <div className="bg-white rounded-2xl p-6 shadow-lg card-hover border-2 border-stone-100 relative z-10">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mb-4 mx-auto`}
                  >
                    <step.Icon className="w-8 h-8 text-white" strokeWidth={1.75} />
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-amber-600 font-bold tracking-wider mb-2">STAGE {step.stage}</div>
                    <h3 className="font-display text-xl font-bold text-stone-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-stone-600 leading-relaxed">{step.desc}</p>
                  </div>
                </div>

                <div className="hidden md:block absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-white rounded-full border-4 border-amber-400 shadow-lg flex items-center justify-center z-20">
                  <div className="w-4 h-4 bg-amber-500 rounded-full animate-pulse" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-white rounded-2xl shadow-2xl overflow-hidden border border-stone-200">
            <div className="bg-gradient-to-r from-stone-900 to-stone-800 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-white font-semibold text-sm">Live Assignment Tracker</span>
              </div>
              <div className="text-green-400 text-xs font-mono flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                LIVE
              </div>
            </div>

            <div className="p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl shrink-0">
                  MK
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-display text-2xl font-bold text-stone-900">Maria Kowalski</h4>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">ON TRACK</span>
                  </div>
                  <p className="text-stone-600">Senior Engineer • Tech Corp → Nairobi Office</p>
                  <p className="text-sm text-stone-500 mt-1">Relocating from Warsaw, Poland • Family of 4 (2 children, 1 dog)</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                  <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0" />
                  <div className="flex-1">
                    <div className="font-semibold text-stone-900">Pre-departure orientation completed</div>
                    <div className="text-sm text-stone-600">Cultural briefing, safety guidelines, Kenya basics • Nov 15</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                  <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0" />
                  <div className="flex-1">
                    <div className="font-semibold text-stone-900">Property secured in Karen</div>
                    <div className="text-sm text-stone-600">4-bed house • International school nearby • Pet-friendly • Nov 28</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500 animate-pulse">
                  <div className="w-6 h-6 rounded-full border-4 border-amber-500 border-t-transparent animate-spin shrink-0" />
                  <div className="flex-1">
                    <div className="font-semibold text-stone-900">Airport pickup & temporary housing</div>
                    <div className="text-sm text-stone-600">Arriving Dec 12 • Serviced apartment in Westlands • 10 days</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-stone-50 rounded-lg border-l-4 border-stone-300">
                  <div className="w-6 h-6 rounded-full border-4 border-stone-300 shrink-0" />
                  <div className="flex-1">
                    <div className="font-semibold text-stone-600">School enrollment & pet clearance</div>
                    <div className="text-sm text-stone-500">Scheduled for Dec 13-15 • Documents ready</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-stone-50 rounded-lg border-l-4 border-stone-300">
                  <div className="w-6 h-6 rounded-full border-4 border-stone-300 shrink-0" />
                  <div className="flex-1">
                    <div className="font-semibold text-stone-600">Move-in & utilities activation</div>
                    <div className="text-sm text-stone-500">Planned for Dec 20 • Furniture delivery coordinated</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-stone-50 rounded-lg">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-stone-600 font-medium">Overall Progress</span>
                  <span className="text-stone-900 font-bold">45% Complete</span>
                </div>
                <div className="mt-2 h-3 bg-stone-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-amber-500 to-green-500 rounded-full" style={{ width: '45%', transition: 'width 1s ease' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
