import Image from "next/image";
import Link from "next/link";

export default function Gallery() {
  const images = [
    {
      src: "/images/IMG_8056.JPG",
      alt: "Interior painting project"
    },
    {
      src: "/images/IMG_8057.JPG",
      alt: "Exterior painting work"
    },
    {
      src: "/images/IMG_8058.jpg",
      alt: "Kitchen cabinet spraying"
    },
    {
      src: "/images/IMG_8059.jpg",
      alt: "Decorative finish detail"
    },
    {
      src: "/images/IMG_8060.jpg",
      alt: "Commercial painting project"
    },
    {
      src: "/images/IMG_8061.jpg",
      alt: "Living room transformation"
    },
    {
      src: "/images/IMG_8062.jpg",
      alt: "Modern kitchen finish"
    },
    {
      src: "/images/IMG_8063.jpg",
      alt: "Professional wall finish"
    }
  ];

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block border-b-2 border-[#27403d] pb-2 mb-4">
            <span className="text-sm font-semibold tracking-widest text-[#27403d] uppercase">
              Our Work
            </span>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden bg-gray-100 shadow-md transition-all duration-300 hover:shadow-xl"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-[#27403d]/0 transition-all duration-300 group-hover:bg-[#27403d]/30"></div>
            </div>
          ))}
        </div>

        {/* Social Media Links */}
        <div className="text-center">
          <h3 className="text-2xl font-semibold text-[#27403d] mb-6">
            Connect with Us
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://www.facebook.com/profile.php?id=61577942811119"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#1877f2] hover:bg-[#165ec9] text-white font-medium px-8 py-3 rounded-lg transition-colors duration-300 shadow-md hover:shadow-lg"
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
              className="flex items-center gap-3 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:from-[#6b2f94] hover:via-[#d11818] hover:to-[#d99639] text-white font-medium px-8 py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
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
    </section>
  );
}