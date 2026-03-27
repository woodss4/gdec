"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [domesticOpen, setDomesticOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#27403d] shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center transition-opacity hover:opacity-80">
            <Image
              src="/logo.png"
              alt="GDEC Decorating Services"
              width={180}
              height={60}
              className="h-12 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation Menu */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="relative text-sm font-medium tracking-wider text-white/90 transition-colors hover:text-white uppercase after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
            >
              Home
            </Link>

            {/* Our Services Dropdown */}
            <div className="relative group">
              <Link
                href="/our-services"
                className="relative flex items-center gap-1 text-sm font-medium tracking-wider text-white/90 transition-colors hover:text-white uppercase after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
              >
                Our Services
                <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-[#27403d] border border-white/20 shadow-xl rounded py-2 min-w-[200px]">
                  {/* Domestic with submenu */}
                  <div className="relative group/domestic">
                    <button className="w-full text-left px-4 py-2 text-sm font-medium tracking-wider text-white/90 hover:text-white hover:bg-white/10 transition-colors uppercase flex items-center justify-between">
                      Domestic
                      <svg className="w-3 h-3 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                    {/* Domestic submenu */}
                    <div className="absolute left-full top-0 ml-1 opacity-0 invisible group-hover/domestic:opacity-100 group-hover/domestic:visible transition-all duration-200">
                      <div className="bg-[#27403d] border border-white/20 shadow-xl rounded py-2 min-w-[160px]">
                        <Link
                          href="/interior"
                          className="block px-4 py-2 text-sm font-medium tracking-wider text-white/90 hover:text-white hover:bg-white/10 transition-colors uppercase"
                        >
                          Interior
                        </Link>
                        <Link
                          href="/exterior"
                          className="block px-4 py-2 text-sm font-medium tracking-wider text-white/90 hover:text-white hover:bg-white/10 transition-colors uppercase"
                        >
                          Exterior
                        </Link>
                      </div>
                    </div>
                  </div>

                  <Link
                    href="/commercial"
                    className="block px-4 py-2 text-sm font-medium tracking-wider text-white/90 hover:text-white hover:bg-white/10 transition-colors uppercase"
                  >
                    Commercial
                  </Link>
                  <Link
                    href="/kitchen-spraying"
                    className="block px-4 py-2 text-sm font-medium tracking-wider text-white/90 hover:text-white hover:bg-white/10 transition-colors uppercase"
                  >
                    Kitchen Spraying
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/about"
              className="relative text-sm font-medium tracking-wider text-white/90 transition-colors hover:text-white uppercase after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
            >
              About Us
            </Link>
            <Link
              href="/our-work"
              className="relative text-sm font-medium tracking-wider text-white/90 transition-colors hover:text-white uppercase after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
            >
              Our Work
            </Link>
            <Link
              href="/contact"
              className="bg-white px-8 py-2.5 text-sm font-semibold tracking-wider text-[#27403d] shadow-md transition-all hover:bg-white/95 hover:shadow-lg uppercase"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="flex md:hidden flex-col gap-1.5 p-2 relative z-50"
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className={`h-0.5 w-6 bg-white transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`h-0.5 w-6 bg-white transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`h-0.5 w-6 bg-white transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#27403d] transition-all duration-300 md:hidden ${
          mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <nav className={`flex h-screen flex-col items-center justify-center gap-6 transition-all duration-500 ${
          mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <Link
            href="/"
            className="text-2xl font-medium tracking-wider text-white/90 transition-colors hover:text-white uppercase"
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </Link>

          {/* Mobile Our Services Submenu */}
          <div className="flex flex-col items-center gap-4 w-full px-8">
            <button
              className="text-2xl font-medium tracking-wider text-white/90 transition-colors hover:text-white uppercase"
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              Our Services {servicesOpen ? '−' : '+'}
            </button>
            {servicesOpen && (
              <div className="flex flex-col items-center gap-4 w-full">
                {/* Domestic Submenu */}
                <div className="flex flex-col items-center gap-3 w-full">
                  <button
                    className="text-xl font-medium tracking-wider text-white/80 transition-colors hover:text-white uppercase"
                    onClick={() => setDomesticOpen(!domesticOpen)}
                  >
                    Domestic {domesticOpen ? '−' : '+'}
                  </button>
                  {domesticOpen && (
                    <div className="flex flex-col items-center gap-2 w-full">
                      <Link
                        href="/interior"
                        className="text-lg font-medium tracking-wider text-white/70 transition-colors hover:text-white uppercase"
                        onClick={() => {
                          setDomesticOpen(false);
                          setServicesOpen(false);
                          setMobileMenuOpen(false);
                        }}
                      >
                        Interior
                      </Link>
                      <Link
                        href="/exterior"
                        className="text-lg font-medium tracking-wider text-white/70 transition-colors hover:text-white uppercase"
                        onClick={() => {
                          setDomesticOpen(false);
                          setServicesOpen(false);
                          setMobileMenuOpen(false);
                        }}
                      >
                        Exterior
                      </Link>
                    </div>
                  )}
                </div>

                <Link
                  href="/commercial"
                  className="text-xl font-medium tracking-wider text-white/80 transition-colors hover:text-white uppercase"
                  onClick={() => {
                    setServicesOpen(false);
                    setMobileMenuOpen(false);
                  }}
                >
                  Commercial
                </Link>
                <Link
                  href="/kitchen-spraying"
                  className="text-xl font-medium tracking-wider text-white/80 transition-colors hover:text-white uppercase"
                  onClick={() => {
                    setServicesOpen(false);
                    setMobileMenuOpen(false);
                  }}
                >
                  Kitchen Spraying
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/about"
            className="text-2xl font-medium tracking-wider text-white/90 transition-colors hover:text-white uppercase"
            onClick={() => setMobileMenuOpen(false)}
          >
            About Us
          </Link>
          <Link
            href="/our-work"
            className="text-2xl font-medium tracking-wider text-white/90 transition-colors hover:text-white uppercase"
            onClick={() => setMobileMenuOpen(false)}
          >
            Our Work
          </Link>
          <Link
            href="/contact"
            className="mt-4 bg-white px-12 py-4 text-lg font-semibold tracking-wider text-[#27403d] shadow-lg transition-all hover:bg-white/95 uppercase"
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </Link>
        </nav>
      </div>
    </>
  );
}