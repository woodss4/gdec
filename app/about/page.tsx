"use client";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        {/* Background Image with Black Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#27403d]"></div>
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white lg:text-6xl mb-6">
              About GDEC
            </h1>
            <p className="text-lg text-white/90 max-w-3xl mx-auto leading-relaxed">
              Your trusted partner for professional painting, decorating, and kitchen spraying services in Norfolk and surrounding areas.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-6">
              <div className="inline-block border-b-2 border-[#27403d] pb-2 mb-4">
                <span className="text-sm font-semibold tracking-widest text-[#27403d] uppercase">
                  Our Story
                </span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#27403d] lg:text-4xl">
                Bringing Quality & Craftsmanship to Every Project
              </h2>
              <p className="text-gray-700 leading-relaxed">
                At GDEC, we believe that every surface tells a story and every finish should be flawless. Based in Norfolk, we've built our reputation on delivering expert painting, decorating, and kitchen spraying services with care and precision.
              </p>
              <p className="text-gray-700 leading-relaxed">
                From full home refreshes to modern kitchen makeovers, we bring your vision to life, on time and within budget. Our commitment to quality craftsmanship and customer satisfaction has made us a trusted name in the community.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Whether it's transforming tired kitchens with professional spraying, refreshing interior spaces, or protecting exteriors with durable finishes, we approach every project with the same dedication to excellence.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We're proud to be part of the Norfolk community and believe in giving back wherever we can. From sponsoring local football teams to supporting community initiatives, we're committed to helping our neighbors thrive. When you choose GDEC, you're not just getting exceptional decorating services, you're supporting a local business that invests in the community we all call home.
              </p>
            </div>
            <div className="relative h-[400px] lg:h-[500px]">
              <Image
                src="/about.jpg"
                alt="GDEC team at work"
                fill
                className="object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block border-b-2 border-[#27403d] pb-2 mb-4">
              <span className="text-sm font-semibold tracking-widest text-[#27403d] uppercase">
                Why Choose Us
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#27403d] lg:text-4xl mb-6">
              What Sets Us Apart
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Quality Craftsmanship
              </h3>
              <p className="text-gray-700 leading-relaxed">
                We take pride in delivering high-quality finishes with meticulous attention to detail on every project, no matter the size.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Professional Service
              </h3>
              <p className="text-gray-700 leading-relaxed">
                From initial consultation to final touches, we maintain clear communication and professionalism throughout your project.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                On Time, On Budget
              </h3>
              <p className="text-gray-700 leading-relaxed">
                We respect your time and budget, delivering projects as promised without compromising on quality or craftsmanship.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                4
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Expert Knowledge
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Our team has extensive experience across all aspects of painting, decorating, and kitchen spraying services.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                5
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Premium Materials
              </h3>
              <p className="text-gray-700 leading-relaxed">
                We use only high-quality paints, finishes, and materials to ensure long-lasting, beautiful results.
              </p>
            </div>

            <div className="bg-white p-8 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#27403d] text-white text-xl font-bold">
                6
              </div>
              <h3 className="text-xl font-bold text-[#27403d] mb-4 uppercase">
                Customer Satisfaction
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Your satisfaction is our priority. We're not finished until you're completely happy with the results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block border-b-2 border-[#27403d] pb-2 mb-4">
              <span className="text-sm font-semibold tracking-widest text-[#27403d] uppercase">
                What We Do
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#27403d] lg:text-4xl mb-6">
              Our Services
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="border-l-4 border-[#27403d] bg-gray-50 p-6">
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Interior Painting
              </h3>
              <p className="text-gray-700">
                Transform your indoor spaces with professional painting services and flawless finishes.
              </p>
            </div>

            <div className="border-l-4 border-[#27403d] bg-gray-50 p-6">
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Exterior Painting
              </h3>
              <p className="text-gray-700">
                Protect and beautify your property with weather-resistant exterior painting solutions.
              </p>
            </div>

            <div className="border-l-4 border-[#27403d] bg-gray-50 p-6">
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Kitchen Spraying
              </h3>
              <p className="text-gray-700">
                Give your kitchen a modern makeover with our professional cabinet spraying services.
              </p>
            </div>

            <div className="border-l-4 border-[#27403d] bg-gray-50 p-6">
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Decorative Finishes
              </h3>
              <p className="text-gray-700">
                Elevate your space with specialty finishes and bespoke decorative treatments.
              </p>
            </div>

            <div className="border-l-4 border-[#27403d] bg-gray-50 p-6">
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Commercial Projects
              </h3>
              <p className="text-gray-700">
                Professional services for offices, retail spaces, and commercial properties.
              </p>
            </div>

            <div className="border-l-4 border-[#27403d] bg-gray-50 p-6">
              <h3 className="text-lg font-bold text-[#27403d] mb-3 uppercase">
                Free Consultations
              </h3>
              <p className="text-gray-700">
                Get expert advice and detailed quotes at no cost or obligation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#27403d] py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-white/90 mb-8 leading-relaxed">
            Contact us today for a free consultation and discover how we can transform your space.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-6 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white px-10 py-4 text-base font-semibold tracking-wide text-[#27403d] shadow-xl transition-all hover:bg-white/95 hover:shadow-2xl uppercase"
            >
              Get Your Free Quote
            </Link>
            <a
              href="tel:+447853651782"
              className="inline-flex items-center justify-center border-2 border-white px-10 py-4 text-base font-semibold tracking-wide text-white transition-all hover:bg-white hover:text-[#27403d] uppercase"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}