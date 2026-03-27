// app/commercial/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function CommercialPage() {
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
              backgroundImage: "url('/hero2.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          ></div>
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white lg:text-6xl mb-6">
              Commercial Painting Services
            </h1>
            <p className="text-lg text-white/90 max-w-3xl mx-auto leading-relaxed">
              Professional painting solutions for offices, retail spaces, and commercial properties across Norfolk.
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
                  Commercial Painting
                </span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#27403d] lg:text-4xl">
                Expert Commercial Painting Solutions
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We understand that commercial painting projects require minimal disruption to your business operations. Our team works efficiently and professionally to deliver high-quality results on time and within budget.
              </p>
              <p className="text-gray-700 leading-relaxed">
                From offices and retail spaces to industrial units and hospitality venues, we have the expertise and equipment to handle projects of any size. We work flexible hours, including evenings and weekends, to minimize impact on your business.
              </p>
              <div className="bg-[#27403d]/5 border-l-4 border-[#27403d] p-6">
                <p className="text-[#27403d] font-semibold mb-2">Professional & Reliable</p>
                <p className="text-gray-700">Fully insured, health & safety compliant, and committed to delivering exceptional results.</p>
              </div>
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
                src="/comercial.jpg"
                alt="Commercial painting service"
                fill
                className="object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Commercial Services */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block border-b-2 border-[#27403d] pb-2 mb-4">
              <span className="text-sm font-semibold tracking-widest text-[#27403d] uppercase">
                Our Services
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#27403d] lg:text-4xl mb-6">
              Commercial Painting Expertise
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Office Buildings
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Professional painting for offices, meeting rooms, reception areas, and common spaces to create a productive work environment.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Retail Spaces
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Transform shops, showrooms, and retail units with attractive finishes that enhance customer experience and brand image.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Restaurants & Cafes
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Create the perfect ambiance for hospitality venues with durable, easy-to-clean finishes that meet food safety standards.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                4
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Warehouses & Industrial
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Heavy-duty coatings and protective finishes for industrial spaces, warehouses, and manufacturing facilities.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                5
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Schools & Education
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Safe, low-VOC paints for classrooms, corridors, and educational facilities with flexible scheduling during holidays.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                6
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Healthcare Facilities
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Hygienic, antimicrobial paints suitable for medical practices, clinics, and healthcare environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us for Commercial */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block border-b-2 border-[#27403d] pb-2 mb-4">
              <span className="text-sm font-semibold tracking-widest text-[#27403d] uppercase">
                Why Choose GDEC
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#27403d] lg:text-4xl mb-6">
              Commercial Painting You Can Trust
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
                <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Minimal Disruption</h3>
                <p className="text-gray-700">We work around your schedule, including evenings and weekends, to keep your business running smoothly.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-[#27403d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Fast Turnaround</h3>
                <p className="text-gray-700">Efficient project management and experienced teams ensure quick completion without compromising quality.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-[#27403d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Health & Safety</h3>
                <p className="text-gray-700">Full compliance with health and safety regulations, risk assessments, and proper site management.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-[#27403d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Fully Insured</h3>
                <p className="text-gray-700">Comprehensive public liability insurance for your peace of mind and property protection.</p>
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
                <p className="text-gray-700">Transparent quotes with no hidden costs, offering excellent value for professional commercial work.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-[#27403d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#27403d] mb-2 uppercase">Professional Standards</h3>
                <p className="text-gray-700">High-quality materials, expert workmanship, and attention to detail on every commercial project.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block border-b-2 border-[#27403d] pb-2 mb-4">
              <span className="text-sm font-semibold tracking-widest text-[#27403d] uppercase">
                Our Process
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#27403d] lg:text-4xl mb-6">
              How We Work With Commercial Clients
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Site Survey
              </h3>
              <p className="text-gray-700">
                Comprehensive assessment of your premises and specific requirements.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Detailed Quote
              </h3>
              <p className="text-gray-700">
                Clear, itemized quotation with timeline and material specifications.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Planning
              </h3>
              <p className="text-gray-700">
                Schedule work to minimize disruption and coordinate with your operations.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                4
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Execution
              </h3>
              <p className="text-gray-700">
                Professional painting with minimal business disruption and daily updates.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                5
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Handover
              </h3>
              <p className="text-gray-700">
                Final inspection, thorough cleanup, and project completion sign-off.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Scale */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block border-b-2 border-[#27403d] pb-2 mb-4">
              <span className="text-sm font-semibold tracking-widest text-[#27403d] uppercase">
                Project Scale
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#27403d] lg:text-4xl mb-6">
              From Small Offices to Large Commercial Sites
            </h2>
            <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed">
              No project is too big or too small. We handle everything from single-room refreshes to multi-site commercial contracts.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-gray-50 p-8 text-center border-t-4 border-[#27403d]">
              <div className="mb-6">
                <div className="text-4xl font-bold text-[#27403d] mb-2">Small</div>
                <div className="text-sm text-gray-600 uppercase tracking-wide">Single Rooms</div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Individual offices, meeting rooms, or small retail spaces painted to perfection.
              </p>
            </div>

            <div className="bg-gray-50 p-8 text-center border-t-4 border-[#27403d]">
              <div className="mb-6">
                <div className="text-4xl font-bold text-[#27403d] mb-2">Medium</div>
                <div className="text-sm text-gray-600 uppercase tracking-wide">Full Buildings</div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Complete office fit-outs, retail units, or restaurants from floor to ceiling.
              </p>
            </div>

            <div className="bg-gray-50 p-8 text-center border-t-4 border-[#27403d]">
              <div className="mb-6">
                <div className="text-4xl font-bold text-[#27403d] mb-2">Large</div>
                <div className="text-sm text-gray-600 uppercase tracking-wide">Multi-Site Projects</div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Large commercial complexes, chains, or industrial facilities across multiple locations.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="bg-[#27403d] py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl mb-6">
            Ready to Start Your Commercial Project?
          </h2>
          <p className="text-lg text-white/90 mb-8 leading-relaxed">
            Contact us today for a free site survey and competitive quote for your commercial painting needs.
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