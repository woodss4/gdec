import Link from "next/link";

export default function Services() {
  const services = [
    {
      title: "Interior Painting",
      description: "Transform your indoor spaces with flawless finishes and attention to detail. From living rooms to bedrooms, we deliver exceptional results.",
      href: "/interior",
      features: ["Wall Preparation", "Premium Paints", "Clean Finish"]
    },
    {
      title: "Exterior Painting",
      description: "Protect and beautify your property's exterior with weather-resistant coatings and expert application techniques.",
      href: "/exterior",
      features: ["Weather Protection", "Surface Prep", "Long-lasting Results"]
    },
    {
      title: "Kitchen Spraying",
      description: "Give your kitchen a modern makeover with professional cabinet spraying. High-quality finishes that transform tired kitchens into stunning spaces.",
      href: "/kitchen-spraying",
      features: ["Cabinet Refinishing", "Smooth Finish", "Cost-effective Upgrade"]
    },
    {
      title: "Commercial Projects",
      description: "Professional painting and decorating services for offices, retail spaces, and commercial properties of any size.",
      href: "/commercial",
      features: ["Minimal Disruption", "Fast Turnaround", "Professional Standards"]
    }
  ];

  return (
    <section className="bg-gray-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block border-b-2 border-[#27403d] pb-2 mb-4">
            <span className="text-sm font-semibold tracking-widest text-[#27403d] uppercase">
              Our Services
            </span>
          </div>
          <h2 className="text-4xl font-bold tracking-tight text-[#27403d] lg:text-5xl mb-6">
            Professional Painting & Decorating
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
            >
              {/* Number Badge */}
              <div className="absolute top-0 right-0 bg-[#27403d] text-white px-4 py-2 text-sm font-bold">
                0{index + 1}
              </div>

              <div className="space-y-4 mt-4">
                <h3 className="text-xl font-bold text-[#27403d] uppercase tracking-wide">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2 pt-4">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-[#27403d] mt-0.5">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Learn More Link */}
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-2 pt-4 text-sm font-semibold text-[#27403d] uppercase tracking-wide transition-all group-hover:gap-3"
                >
                  Learn More
                  <span className="transition-transform">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-[#27403d] px-10 py-4 text-base font-semibold tracking-wider text-white shadow-lg transition-all hover:bg-[#1f3532] hover:shadow-xl uppercase"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}