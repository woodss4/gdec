"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function InteriorPage() {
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
              backgroundImage: "url('/images/IMG_8067.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'top',
              backgroundRepeat: 'no-repeat'
            }}
          ></div>
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white lg:text-6xl mb-6">
              Interior Painting Services
            </h1>
            <p className="text-lg text-white/90 max-w-3xl mx-auto leading-relaxed">
              Transform your indoor spaces with professional painting services that deliver flawless finishes and lasting beauty.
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
                  Interior Painting
                </span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#27403d] lg:text-4xl">
                Expert Interior Painting for Your Home
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Whether you're looking to refresh a single room or transform your entire home, our interior painting services deliver exceptional results. We use premium paints and proven techniques to ensure a beautiful, long-lasting finish.
              </p>
              <p className="text-gray-700 leading-relaxed">
                From careful surface preparation to the final coat, we pay attention to every detail. Our team works efficiently and cleanly, minimizing disruption to your daily life while delivering professional results you'll love.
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
                src="/interior.jpg"
                alt="Interior painting service"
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
              Interior Painting Services
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Living Rooms
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Create the perfect atmosphere in your living space with expertly applied paint finishes that reflect your style.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Bedrooms
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Transform your bedrooms into peaceful retreats with calming colors and smooth, flawless finishes.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Kitchens & Bathrooms
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Moisture-resistant paints and durable finishes perfect for high-humidity areas of your home.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                4
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Hallways & Stairs
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Professional painting of high-traffic areas with durable paints that withstand daily wear and tear.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                5
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Ceilings & Trim
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Crisp, clean lines and perfect coverage for ceilings, skirting boards, and architectural details.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                6
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Whole Home Projects
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Complete interior transformations with consistent, professional results throughout your property.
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

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Consultation
              </h3>
              <p className="text-gray-700">
                We discuss your vision, assess the space, and provide expert recommendations and a detailed quote.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Preparation
              </h3>
              <p className="text-gray-700">
                Thorough surface preparation including filling, sanding, and priming for perfect adhesion.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Painting
              </h3>
              <p className="text-gray-700">
                Expert application of premium paints using professional techniques for flawless coverage.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                4
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Final Inspection
              </h3>
              <p className="text-gray-700">
                Thorough cleanup and walkthrough to ensure your complete satisfaction with the results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block border-b-2 border-[#27403d] pb-2 mb-4">
              <span className="text-sm font-semibold tracking-widest text-[#27403d] uppercase">
                Why Choose GDEC
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#27403d] lg:text-4xl mb-6">
              Quality Interior Painting You Can Trust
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
                <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Premium Materials</h3>
                <p className="text-gray-700">We use only high-quality paints from trusted brands for lasting results.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-[#27403d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Expert Craftsmen</h3>
                <p className="text-gray-700">Experienced painters with an eye for detail and commitment to excellence.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-[#27403d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Clean & Tidy</h3>
                <p className="text-gray-700">Careful protection of your furniture and thorough cleanup after every job.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-[#27403d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Punctual Service</h3>
                <p className="text-gray-700">We respect your time and complete projects on schedule.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-[#27403d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Transparent Pricing</h3>
                <p className="text-gray-700">Clear, detailed quotes with no hidden costs or surprise charges.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-[#27403d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Satisfaction Guaranteed</h3>
                <p className="text-gray-700">We're not finished until you're completely happy with the results.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#27403d] py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl mb-6">
            Ready to Transform Your Interior?
          </h2>
          <p className="text-lg text-white/90 mb-8 leading-relaxed">
            Get a free, no-obligation quote for your interior painting project today.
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