"use client";

export default function CallButton() {
  return (
    <a
      href="tel:+447853651782"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Call us"
    >
      {/* Pulsing rings animation */}
      <div className="absolute inset-0 animate-ping">
        <div className="h-16 w-16 rounded-full bg-[#27403d] opacity-75"></div>
      </div>
      
      {/* Secondary pulse ring */}
      <div className="absolute inset-0 animate-pulse">
        <div className="h-16 w-16 rounded-full bg-[#27403d] opacity-50"></div>
      </div>

      {/* Main button */}
      <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#27403d] shadow-2xl transition-all duration-300 hover:scale-110 hover:shadow-3xl">
        {/* Phone icon with shake animation on hover */}
        <svg 
          className="h-8 w-8 text-white transition-transform group-hover:animate-bounce" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" 
          />
        </svg>

        {/* Tooltip on hover */}
        <div className="absolute bottom-full right-0 mb-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
          <div className="bg-[#27403d] text-white px-4 py-2 rounded shadow-lg whitespace-nowrap text-sm font-medium">
            Call: +44 7853 651782
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-[#27403d]"></div>
          </div>
        </div>
      </div>
    </a>
  );
}