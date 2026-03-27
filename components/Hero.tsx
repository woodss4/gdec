import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[600px] lg:min-h-[700px] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/home-bg.jpeg"
          alt="GDEC decorating background"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {/* Dark Overlay for text readability */}
        <div className="absolute inset-0 bg-[#000]/70"></div>
      </div>

      <div className="relative z-20 mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20 w-full">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-6 lg:pr-12">
            
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white lg:text-5xl xl:text-6xl max-w-2xl">
              Welcome to GDEC
              <span className="block mt-2 text-3xl lg:text-4xl xl:text-5xl font-normal text-white/90">Decorating Services</span>
            </h1>
            
            <p className="max-w-xl text-base leading-relaxed text-white/90 lg:text-lg pt-2">
              Expert painting, decorating, and kitchen spraying services in Norfolk. High-quality finishes delivered on time and within budget.
            </p>
            
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-6 pt-4">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center bg-white px-8 py-3.5 text-sm font-semibold tracking-wide text-[#27403d] shadow-lg transition-all hover:bg-white/95 hover:shadow-xl hover:scale-105 uppercase"
              >
                Request Free Consultation
                <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <Link
                href="/our-services"
                className="inline-flex items-center justify-center border-2 border-white bg-transparent px-8 py-3.5 text-sm font-semibold tracking-wide text-white transition-all hover:bg-white hover:text-[#27403d] uppercase"
              >
                Our Services
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 pt-6 text-white/80">
             <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Dustless Sanding System</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Fully Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Free Quotes</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Norfolk Based</span>
              </div>
            </div>
          </div>

          {/* Stacked Tilted Images */}
          <div className="relative h-[400px] lg:h-[500px] hidden lg:block">
            {/* Image 1 - Tilted Left (Back) */}
            <div className="absolute top-8 left-0 w-[70%] h-[360px] -rotate-6 transform transition-transform hover:rotate-0 hover:scale-105 duration-500">
              <div className="relative h-full overflow-hidden shadow-2xl border-4 border-white/20">
                <Image
                  src="/hero2.jpg"
                  alt="Professional painting service"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Image 2 - Tilted Right (Front) */}
            <div className="absolute top-16 right-0 w-[70%] h-[360px] rotate-6 transform transition-transform hover:rotate-0 hover:scale-105 duration-500 z-10">
              <div className="relative h-full overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src="/hero1.jpg"
                  alt="Expert decorating service"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}