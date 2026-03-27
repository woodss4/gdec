"use client";

import { useEffect, useRef, useState } from "react";

export default function Reviews() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isUserInteracting, setIsUserInteracting] = useState(false);

  const reviews = [
    {
      name: "Sarah Mitchell",
      location: "Norfolk",
      rating: 5,
      service: "Kitchen Spraying",
      text: "GDEC transformed our tired kitchen into something absolutely stunning! The team was professional, punctual, and the finish is flawless.",
      date: "October 2024"
    },
    {
      name: "James Peterson",
      location: "Wymondham",
      rating: 5,
      service: "Interior Painting",
      text: "Exceptional service from start to finish. The attention to detail was outstanding and they completed our living room ahead of schedule.",
      date: "September 2024"
    },
    {
      name: "Emma Collins",
      location: "Norfolk",
      rating: 5,
      service: "Exterior Painting",
      text: "Our house looks brand new! The exterior painting has completely transformed the appearance. Very professional team.",
      date: "August 2024"
    },
    {
      name: "David Thompson",
      location: "Dereham",
      rating: 5,
      service: "Commercial Project",
      text: "We hired GDEC to paint our office space. They worked around our business hours and caused minimal disruption. Fantastic results!",
      date: "November 2024"
    },
    {
      name: "Lisa Anderson",
      location: "Norfolk",
      rating: 5,
      service: "Decorative Finishes",
      text: "The feature wall in our dining room is absolutely gorgeous! The team took time to understand our vision and delivered beyond expectations.",
      date: "July 2024"
    },
    {
      name: "Michael Brown",
      location: "Norfolk",
      rating: 5,
      service: "Kitchen Spraying",
      text: "Could not be happier with our kitchen transformation. High quality work at a great price. Would highly recommend GDEC!",
      date: "September 2024"
    }
  ];

  const duplicatedReviews = [...reviews, ...reviews, ...reviews];

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setIsUserInteracting(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
    scrollRef.current.style.cursor = 'grabbing';
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      setIsDragging(false);
      if (scrollRef.current) {
        scrollRef.current.style.cursor = 'grab';
      }
    }
    setIsUserInteracting(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (scrollRef.current) {
      scrollRef.current.style.cursor = 'grab';
    }
    setTimeout(() => setIsUserInteracting(false), 100);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseEnter = () => {
    setIsUserInteracting(true);
  };

  const handleTouchStart = () => {
    setIsUserInteracting(true);
  };

  const handleTouchEnd = () => {
    setTimeout(() => setIsUserInteracting(false), 100);
  };

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationFrameId: number;
    let scrollPosition = scrollContainer.scrollLeft;
    const scrollSpeed = 0.5;

    const scroll = () => {
      if (!isUserInteracting) {
        scrollPosition += scrollSpeed;
        
        const maxScroll = scrollContainer.scrollWidth / 3;
        if (scrollPosition >= maxScroll) {
          scrollPosition = 0;
        }
        
        scrollContainer.scrollLeft = scrollPosition;
      } else {
        scrollPosition = scrollContainer.scrollLeft;
      }
      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isUserInteracting]);

  return (
    <section className="bg-gray-50 py-20 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-[#27403d] lg:text-5xl mb-6">
            What Our Clients Say
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it. See what our satisfied customers have to say about our work.
          </p>
        </div>

        {/* Infinite Scrolling Reviews */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto mb-12 scroll-smooth select-none"
          style={{ 
            scrollBehavior: 'auto',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            cursor: 'grab'
          }}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {duplicatedReviews.map((review, index) => (
            <div
              key={index}
              className="flex-none w-full md:w-[calc(33.333%-16px)] bg-white p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300 relative group"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 text-[#27403d]/10 text-6xl leading-none font-serif">
                "
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="h-5 w-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-700 leading-relaxed mb-6 italic min-h-[120px]">
                "{review.text}"
              </p>

              {/* Reviewer Info */}
              <div className="border-t border-gray-200 pt-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#27403d] text-white text-lg font-bold flex-shrink-0">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-[#27403d]">
                      {review.name}
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 text-xs text-gray-600 mt-3">
                  <span className="font-semibold text-[#27403d]">
                    {review.service}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}