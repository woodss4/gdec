"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ExteriorPage() {
  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        {/* Background Image with Black Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/85"></div>
          <div 
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: "url('/images/IMG_8060.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          ></div>
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white lg:text-6xl mb-6">
              Exterior Painting Services
            </h1>
            <p className="text-lg text-white/90 max-w-3xl mx-auto leading-relaxed">
              Protect and beautify your property with professional exterior painting that stands up to the elements.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-6">
              <div className="inline-block border-b-2 border-[#27403d] pb-2 mb-4">
                <span className="text-sm font-semibold tracking-widest text-[#27403d] uppercase">
                  Exterior Painting
                </span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#27403d] lg:text-4xl">
                Professional Exterior Painting for Your Property
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Your property's exterior is constantly exposed to harsh weather conditions. Our expert exterior painting services not only enhance your home's curb appeal but also provide essential protection against the elements.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We use premium, weather-resistant paints and advanced preparation techniques to ensure a beautiful, durable finish that lasts for years. From thorough cleaning and repairs to multiple coats of quality paint, we handle every detail with precision.
              </p>
              <div className="pt-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-[#27403d] px-8 py-3.5 text-sm font-semibold tracking-wide text-white shadow-lg transition-all hover:bg-[#1f3532] hover:shadow-xl uppercase"
                >
                  Get a Free Quote
                </Link>
              </div>
            </div>
            
            <div className="relative h-[400px] lg:h-[500px]">
              <Image
                src="/images/IMG_8056.JPG"
                alt="Exterior painting service"
                fill
                className="object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services We Offer */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block border-b-2 border-[#27403d] pb-2 mb-4">
              <span className="text-sm font-semibold tracking-widest text-[#27403d] uppercase">
                What We Do
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#27403d] lg:text-4xl mb-6">
              Exterior Painting Services
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                House Exteriors
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Complete exterior painting for residential properties, enhancing curb appeal and providing weather protection.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Render & Masonry
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Expert painting of rendered walls, brick, and masonry surfaces with appropriate primers and paints.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Woodwork & Trim
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Painting and protection of exterior woodwork including fascias, soffits, window frames, and doors.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                4
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Fences & Gates
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Protective coatings and decorative finishes for wooden fences, gates, and garden structures.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                5
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Garages & Sheds
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Complete painting services for outbuildings, ensuring they match your property's aesthetic.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                6
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Weatherproofing
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Specialized treatments to protect your property from moisture, UV damage, and temperature changes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block border-b-2 border-[#27403d] pb-2 mb-4">
              <span className="text-sm font-semibold tracking-widest text-[#27403d] uppercase">
                Our Process
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#27403d] lg:text-4xl mb-6">
              How We Work
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Inspection
              </h3>
              <p className="text-gray-700">
                Thorough assessment of your property's exterior condition and surfaces.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Cleaning
              </h3>
              <p className="text-gray-700">
                Power washing and deep cleaning to remove dirt, mold, and old paint.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Repairs
              </h3>
              <p className="text-gray-700">
                Filling cracks, repairing damaged areas, and ensuring smooth surfaces.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                4
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Painting
              </h3>
              <p className="text-gray-700">
                Multiple coats of premium weather-resistant paint for lasting protection.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                5
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Completion
              </h3>
              <p className="text-gray-700">
                Final inspection, cleanup, and walkthrough to ensure your satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Weather Protection */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block border-b-2 border-[#27403d] pb-2 mb-4">
              <span className="text-sm font-semibold tracking-widest text-[#27403d] uppercase">
                Protection & Durability
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#27403d] lg:text-4xl mb-6">
              Built to Last in All Weather
            </h2>
            <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed">
              We understand the UK climate and use specialist paints designed to withstand rain, wind, UV exposure, and temperature fluctuations.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="bg-white p-8 text-center shadow-lg">
              <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Weatherproof</h3>
              <p className="text-gray-700">Protection against rain and moisture damage</p>
            </div>

            <div className="bg-white p-8 text-center shadow-lg">
              <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">UV Resistant</h3>
              <p className="text-gray-700">Won't fade or crack in sunlight</p>
            </div>

            <div className="bg-white p-8 text-center shadow-lg">
              <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Durable</h3>
              <p className="text-gray-700">Long-lasting finish that won't peel</p>
            </div>

            <div className="bg-white p-8 text-center shadow-lg">
              <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Low Maintenance</h3>
              <p className="text-gray-700">Easy to clean and maintain</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block border-b-2 border-[#27403d] pb-2 mb-4">
              <span className="text-sm font-semibold tracking-widest text-[#27403d] uppercase">
                Why Choose GDEC
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#27403d] lg:text-4xl mb-6">
              Professional Exterior Painting Services
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-[#27403d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Weather-Resistant Paints</h3>
                <p className="text-gray-700">Premium exterior paints designed for the UK climate and long-term protection.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-[#27403d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Thorough Preparation</h3>
                <p className="text-gray-700">Extensive surface prep including cleaning, repairs, and priming for best adhesion.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-[#27403d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Expert Application</h3>
                <p className="text-gray-700">Skilled painters using professional techniques for even, flawless coverage.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-[#27403d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Property Protection</h3>
                <p className="text-gray-700">Careful covering of plants, paths, and fixtures throughout the project.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-[#27403d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Competitive Pricing</h3>
                <p className="text-gray-700">Fair, transparent quotes with exceptional value for professional workmanship.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-[#27403d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Guaranteed Satisfaction</h3>
                <p className="text-gray-700">We stand behind our work and ensure you're delighted with the final result.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#27403d] py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl mb-6">
            Protect Your Property with Professional Exterior Painting
          </h2>
          <p className="text-lg text-white/90 mb-8 leading-relaxed">
            Get a free, no-obligation quote for your exterior painting project today.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-6 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white px-10 py-4 text-base font-semibold tracking-wide text-[#27403d] shadow-xl transition-all hover:bg-white/95 hover:shadow-2xl uppercase"
            >
              Request Free Quote
            </Link>
            <a
              href="tel:+447853651782"
              className="inline-flex items-center justify-center border-2 border-white px-10 py-4 text-base font-semibold tracking-wide text-white transition-all hover:bg-white hover:text-[#27403d] uppercase"
            >
              Call: +44 7853 651782
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}