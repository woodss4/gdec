import Image from "next/image";

export default function About() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* Base Background with Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50/50 to-white"></div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 items-center">

          {/* Content */}
          <div className="space-y-8 order-1 lg:order-2 relative">
            
            <div className="space-y-4">
              <div className="inline-block border-b-2 border-[#27403d] pb-2">
                <span className="text-sm font-semibold tracking-widest text-[#27403d] uppercase">
                  About Us
                </span>
              </div>
              <h2 className="text-4xl font-bold tracking-tight text-[#27403d] lg:text-5xl">
                Crafting Excellence Since Day One
              </h2>
            </div>

            <div className="space-y-6 text-lg leading-relaxed text-gray-700">
              <p>
                At GDEC, we're more than just painters and decorators, we're 
                craftsmen dedicated to transforming your vision into reality. With years of 
                experience and an unwavering commitment to quality, we've built our reputation 
                on precision, reliability, and exceptional results.
              </p>
              <p>
                Every project we undertake, whether residential or commercial, receives the same 
                meticulous attention to detail. We believe that the quality of our work speaks 
                for itself, which is why our clients continue to trust us with their most 
                important spaces.
              </p>
              <p>
                From initial consultation to final inspection, we maintain the highest standards 
                of professionalism and craftsmanship. Your satisfaction isn't just our goal, it's 
                our guarantee.
              </p>
            </div>

            {/* Connect with Us Section */}
            <div className="pt-4">
              <h3 className="text-xl font-semibold text-[#27403d] mb-4">
                Connect with Us
              </h3>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://www.facebook.com/profile.php?id=61577942811119"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-[#1877f2] hover:bg-[#165ec9] text-white font-medium px-6 py-3 rounded-lg transition-colors duration-300 shadow-md hover:shadow-lg"
                >
                  <svg 
                    className="w-5 h-5" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  Our Facebook
                </a>
                
                <a
                  href="https://www.instagram.com/gdecdecorating/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:from-[#6b2f94] hover:via-[#d11818] hover:to-[#d99639] text-white font-medium px-6 py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  <svg 
                    className="w-5 h-5" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  Our Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}