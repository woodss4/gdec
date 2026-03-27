// app/kitchen-spraying/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function KitchenSprayingPage() {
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
              backgroundImage: "url('/kitchen.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          ></div>
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white lg:text-6xl mb-6">
              Kitchen Spraying Services
            </h1>
            <p className="text-lg text-white/90 max-w-3xl mx-auto leading-relaxed">
              Transform your tired kitchen with professional cabinet spraying. A modern makeover at a fraction of the cost of replacement.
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
                  Kitchen Spraying
                </span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#27403d] lg:text-4xl">
                Professional Kitchen Cabinet Spraying
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Give your kitchen a stunning transformation without the hassle and expense of a full replacement. Our professional kitchen spraying service can completely refresh your cabinets, drawers, and doors with a flawless, factory-finish look.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Using advanced spraying techniques and premium paints, we create a smooth, durable finish that's resistant to scratches, stains, and daily wear. Whether you want a classic white, bold colour, or modern matt finish, we'll bring your vision to life.
              </p>
              <div className="bg-[#27403d]/5 border-l-4 border-[#27403d] p-6">
                <p className="text-[#27403d] font-semibold mb-2">Cost-Effective Alternative</p>
                <p className="text-gray-700">Save up to 70% compared to new kitchen installation while achieving stunning results.</p>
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
                src="/images/IMG_8065.jpg"
                alt="Kitchen spraying service"
                fill
                className="object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Spray */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block border-b-2 border-[#27403d] pb-2 mb-4">
              <span className="text-sm font-semibold tracking-widest text-[#27403d] uppercase">
                What We Spray
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#27403d] lg:text-4xl mb-6">
              Complete Kitchen Transformation
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Kitchen Cabinets
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Upper and lower cabinets sprayed to perfection with a smooth, professional finish.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Doors & Drawers
              </h3>
              <p className="text-gray-700 leading-relaxed">
                All doors and drawer fronts sprayed for a consistent, flawless appearance throughout.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Kitchen Islands
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Transform your kitchen island with a striking new colour or refreshed finish.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                4
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Shelving Units
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Open shelving and display units painted to match your new kitchen aesthetic.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                5
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Pantry Cupboards
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Pantry and utility cupboards sprayed for a cohesive look throughout your kitchen.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                6
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Kitchen Furniture
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Tables, breakfast bars, and other kitchen furniture sprayed to your specification.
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
              Professional Kitchen Spraying Process
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-6">
            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Consultation
              </h3>
              <p className="text-gray-700">
                Discuss your vision, choose colours, and receive a detailed quote.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Removal
              </h3>
              <p className="text-gray-700">
                Carefully remove doors, drawers, and hardware for off-site spraying.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Preparation
              </h3>
              <p className="text-gray-700">
                Deep cleaning, sanding, and priming for perfect paint adhesion.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                4
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Spraying
              </h3>
              <p className="text-gray-700">
                Multiple coats applied in controlled environment for flawless finish.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                5
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Curing
              </h3>
              <p className="text-gray-700">
                Allow proper drying time for maximum durability and hardness.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] text-white text-2xl font-bold">
                6
              </div>
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Installation
              </h3>
              <p className="text-gray-700">
                Reinstall everything and reveal your stunning new kitchen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block border-b-2 border-[#27403d] pb-2 mb-4">
              <span className="text-sm font-semibold tracking-widest text-[#27403d] uppercase">
                Benefits
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#27403d] lg:text-4xl mb-6">
              Why Choose Kitchen Spraying?
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="bg-white p-8 shadow-lg">
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">Cost-Effective</h3>
              <p className="text-gray-700 leading-relaxed">
                Save thousands compared to replacing your entire kitchen. Get a brand new look for a fraction of the cost while keeping your existing layout and quality cabinets.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">Quick Turnaround</h3>
              <p className="text-gray-700 leading-relaxed">
                Most projects completed in 3-5 days, compared to weeks of disruption with a full kitchen replacement. Your kitchen is back in use quickly with minimal hassle.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">Durable Finish</h3>
              <p className="text-gray-700 leading-relaxed">
                Professional-grade paints designed for kitchens provide a hard-wearing, wipeable surface that resists scratches, stains, and moisture for years to come.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">Flawless Finish</h3>
              <p className="text-gray-700 leading-relaxed">
                Spray application creates a smooth, factory-quality finish that's impossible to achieve with brush or roller. No brush marks, just perfection.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">Unlimited Colours</h3>
              <p className="text-gray-700 leading-relaxed">
                Choose from thousands of colours and finishes. From classic whites to bold statement colours, we can match any shade you desire.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">Eco-Friendly</h3>
              <p className="text-gray-700 leading-relaxed">
                Reduce waste by refreshing existing cabinets instead of sending them to landfill. A sustainable choice that's better for the environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#27403d] py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl mb-6">
            Ready for a Kitchen Transformation?
          </h2>
          <p className="text-lg text-white/90 mb-8 leading-relaxed">
            Get a free, no-obligation quote and discover how affordable a kitchen makeover can be.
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