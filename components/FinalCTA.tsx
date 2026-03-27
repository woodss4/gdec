import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="relative bg-[#27403d] py-20 lg:py-28 overflow-hidden">

      <div className="relative mx-auto max-w-5xl px-6 lg:px-8 text-center">
        {/* Main Heading */}
        <h2 className="text-3xl font-bold tracking-tight text-white lg:text-5xl mb-6">
          Ready to Transform Your Space?
        </h2>
        
        <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed">
          Get a free, no-obligation consultation and quote. Our team is ready to bring 
          your vision to life with quality craftsmanship and attention to detail.
        </p>

        {/* Features List */}
        <div className="flex flex-wrap justify-center gap-6 mb-10 text-white/90">
          <div className="flex items-center gap-2">
            <span className="text-white text-xl">✓</span>
            <span className="text-sm font-medium uppercase tracking-wide">Free Quotes</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white text-xl">✓</span>
            <span className="text-sm font-medium uppercase tracking-wide">Quality Guaranteed</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white text-xl">✓</span>
            <span className="text-sm font-medium uppercase tracking-wide">Professional Service</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-4 sm:flex-row sm:gap-6 justify-center items-center">
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center bg-white px-10 py-4 text-base font-semibold tracking-wide text-[#27403d] shadow-xl transition-all hover:bg-white/95 hover:shadow-2xl hover:scale-105 uppercase"
          >
            Get Your Free Quote
            <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <a
            href="tel:+447853651782"
            className="inline-flex items-center justify-center border-2 border-white bg-transparent px-10 py-4 text-base font-semibold tracking-wide text-white transition-all hover:bg-white hover:text-[#27403d] uppercase"
          >
            Call: +44 7853 651782
          </a>
        </div>

        {/* Trust Message */}
        <p className="mt-10 text-sm text-white/70 italic">
          Join hundreds of satisfied customers who trust GDEC for their painting and decorating needs
        </p>
      </div>

      {/* Bottom Separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/20"></div>
    </section>
  );
}