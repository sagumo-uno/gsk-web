export default function CTASection() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-gradient-to-br from-amber-600 to-orange-600 text-white relative overflow-hidden">
      <div className="geometric-pattern"></div>
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
          Ready to Bring Your Team to Kenya?
        </h2>
        <p className="text-xl text-amber-50 mb-8">
          Join 150+ global companies who trust us with their international assignments to East Africa.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="mailto:hello@globalshiftskenya.com" className="bg-white text-amber-600 px-8 py-4 rounded-lg hover:bg-stone-100 transition-colors font-semibold">
            Schedule Consultation
          </a>
          <a href="tel:+254700000000" className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-amber-600 transition-all font-semibold">
            Call Us Now
          </a>
        </div>
      </div>
    </section>
  );
}



