"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { locationLinks } from "../locations/data";

const services = [
  {
    name: "Commercial Video Production",
    href: "/services/commercial-video-production",
  },
  {
    name: "Corporate Video Production",
    href: "/services/corporate-video-production",
  },
  {
    name: "Product Video Production",
    href: "/services/product-video-production",
  },
  { name: "Explainer Videos", href: "/services/explainer-videos" },
  { name: "Pitch Videos", href: "/services/pitch-videos" },
  { name: "Franchise Videos", href: "/services/franchise-videos" },
  {
    name: "Fashion Video Production",
    href: "/services/fashion-video-production",
  },
  {
    name: "Real Estate Video Production",
    href: "/services/real-estate-video-production",
  },
  { name: "D2C Video Production", href: "/services/d2c-video-production" },
  { name: "SaaS Video Production", href: "/services/saas-video-production" },
  { name: "3D Product Animation", href: "/services/3d-product-animation" },
  { name: "Motion Graphics", href: "/services/motion-graphics" },
];

const industries = [
  { name: "Apps & SaaS", href: "/industries/apps-saas" },
  { name: "D2C Brands", href: "/industries/d2c-brands" },
  { name: "Real Estate", href: "/industries/real-estate" },
  { name: "Fashion", href: "/industries/fashion" },
  { name: "Electronics & Gadgets", href: "/industries/electronics-gadgets" },
  {
    name: "Industrial & Manufacturing",
    href: "/industries/industrial-manufacturing",
  },
  { name: "Corporate", href: "/industries/corporate" },
  { name: "Healthcare", href: "/industries/healthcare" },
  { name: "Education & EdTech", href: "/industries/education-edtech" },
  { name: "Automotive", href: "/industries/automotive" },
  { name: "Consumer Products", href: "/industries/consumer-products" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const [mobileIndustries, setMobileIndustries] = useState(false);
  const [mobileLocations, setMobileLocations] = useState(false);
  const [desktopMenu, setDesktopMenu] = useState(null);

  const closeMobileMenu = () => {
    setOpen(false);
    setMobileServices(false);
    setMobileIndustries(false);
    setMobileLocations(false);
  };

  const navLink =
    "whitespace-nowrap text-black transition-colors duration-300 hover:text-neutral-500";

  const dropdown =
    "absolute top-8 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-black/10 bg-white/95 p-3 shadow-2xl backdrop-blur-xl";

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed left-0 top-0 z-[100] flex w-full justify-center border-b border-black/10 bg-white shadow-sm"
      aria-label="Main navigation"
    >
      <div className="flex h-[72px] w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:h-[80px] lg:px-8">
        {/* LOGO */}
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label="HipHipVideos Home"
        >
          <Image
            src="/hip hip new logo.png"
            alt="HipHipVideos"
            width={300}
            height={100}
            priority
            quality={100}
            sizes="(max-width: 768px) 120px, 150px"
            className="h-auto w-[110px] object-contain sm:w-[120px] lg:w-[140px]"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <ul className="hidden items-center gap-4 text-[13px] font-medium lg:flex xl:gap-5 xl:text-[14px]">
          <li>
            <Link href="/" className={navLink}>
              Home
            </Link>
          </li>

          {/* SERVICES */}
          <li
            className="relative"
            onMouseEnter={() => setDesktopMenu("services")}
            onMouseLeave={() => setDesktopMenu(null)}
          >
            <Link href="/services" className={navLink}>
              Services
            </Link>

            <AnimatePresence>
              {desktopMenu === "services" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className={`${dropdown} w-[320px]`}
                >
                  <Link
                    href="/services"
                    className="block rounded-lg px-4 py-3 text-sm font-semibold text-black hover:bg-black/5"
                  >
                    All Services
                  </Link>

                  {services.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      className="block rounded-lg px-4 py-2.5 text-sm text-black transition hover:bg-black/5"
                    >
                      {service.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </li>

          <li>
            <Link href="/portfolio" className={navLink}>
              Portfolio
            </Link>
          </li>

          <li>
            <Link href="/case-studies" className={navLink}>
              Case Studies
            </Link>
          </li>

          {/* INDUSTRIES */}
          <li
            className="relative"
            onMouseEnter={() => setDesktopMenu("industries")}
            onMouseLeave={() => setDesktopMenu(null)}
          >
            <Link href="/industries" className={navLink}>
              Industries
            </Link>

            <AnimatePresence>
              {desktopMenu === "industries" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className={`${dropdown} w-[330px]`}
                >
                  <Link
                    href="/industries"
                    className="block rounded-lg px-4 py-3 text-sm font-semibold text-black hover:bg-black/5"
                  >
                    All Industries
                  </Link>

                  {industries.map((industry) => (
                    <Link
                      key={industry.href}
                      href={industry.href}
                      className="block rounded-lg px-4 py-2.5 text-sm text-black transition hover:bg-black/5"
                    >
                      {industry.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </li>

          {/* LOCATIONS */}
          <li
            className="relative"
            onMouseEnter={() => setDesktopMenu("locations")}
            onMouseLeave={() => setDesktopMenu(null)}
          >
            <Link href="/locations" className={navLink}>
              Locations
            </Link>

            <AnimatePresence>
              {desktopMenu === "locations" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className={`${dropdown} w-[280px]`}
                >
                  <Link
                    href="/locations"
                    className="block rounded-lg px-4 py-3 text-sm font-semibold text-black hover:bg-black/5"
                  >
                    All Locations
                  </Link>

                  {locationLinks.map((location) => (
                    <Link
                      key={location.href}
                      href={location.href}
                      className="block rounded-lg px-4 py-2.5 text-sm text-black transition hover:bg-black/5"
                    >
                      {location.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </li>

          <li>
            <Link href="/about" className={navLink}>
              About
            </Link>
          </li>

          <li>
            <Link href="/blog" className={navLink}>
              Blog
            </Link>
          </li>
        </ul>

        {/* DESKTOP CTA BUTTONS */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <Link
            href="/quote"
            className="inline-flex h-[52px] items-center justify-center whitespace-nowrap rounded-xl border border-black bg-white px-5 text-sm font-semibold !text-black transition-all duration-300 hover:bg-black hover:!text-white"
          >
            <span className="!text-inherit">Book a Meeting</span>
          </Link>

          <Link
            href="/quote"
            className="inline-flex h-[52px] min-w-[140px] items-center justify-center whitespace-nowrap rounded-xl bg-black px-6 text-sm font-semibold !text-white opacity-100 transition-all duration-300 hover:bg-neutral-800 hover:!text-white"
          >
            <span className="!text-white opacity-100">Get a Quote</span>
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="text-3xl text-black lg:hidden"
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute left-0 top-[72px] max-h-[calc(100vh-72px)] w-full overflow-y-auto border-t border-black/10 bg-white/95 backdrop-blur-md lg:hidden"
          >
            <ul className="flex flex-col items-center gap-5 p-6 text-base text-black">
              <li>
                <Link href="/" onClick={closeMobileMenu}>
                  Home
                </Link>
              </li>

              {/* MOBILE SERVICES */}
              <li className="w-full max-w-[320px]">
                <button
                  type="button"
                  onClick={() => setMobileServices(!mobileServices)}
                  className="w-full py-1 text-center text-black"
                  aria-expanded={mobileServices}
                >
                  Services {mobileServices ? "−" : "+"}
                </button>

                <AnimatePresence>
                  {mobileServices && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 flex flex-col gap-1 border-t border-black/10 pt-3">
                        <Link
                          href="/services"
                          onClick={closeMobileMenu}
                          className="py-2 text-center text-sm font-semibold"
                        >
                          All Services
                        </Link>

                        {services.map((service) => (
                          <Link
                            key={service.href}
                            href={service.href}
                            onClick={closeMobileMenu}
                            className="py-2 text-center text-sm text-gray-600 hover:text-black"
                          >
                            {service.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              <li>
                <Link href="/portfolio" onClick={closeMobileMenu}>
                  Portfolio
                </Link>
              </li>

              <li>
                <Link href="/case-studies" onClick={closeMobileMenu}>
                  Case Studies
                </Link>
              </li>

              {/* MOBILE INDUSTRIES */}
              <li className="w-full max-w-[320px]">
                <button
                  type="button"
                  onClick={() => setMobileIndustries(!mobileIndustries)}
                  className="w-full py-1 text-center text-black"
                  aria-expanded={mobileIndustries}
                >
                  Industries {mobileIndustries ? "−" : "+"}
                </button>

                <AnimatePresence>
                  {mobileIndustries && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 flex flex-col gap-1 border-t border-black/10 pt-3">
                        <Link
                          href="/industries"
                          onClick={closeMobileMenu}
                          className="py-2 text-center text-sm font-semibold"
                        >
                          All Industries
                        </Link>

                        {industries.map((industry) => (
                          <Link
                            key={industry.href}
                            href={industry.href}
                            onClick={closeMobileMenu}
                            className="py-2 text-center text-sm text-gray-600 hover:text-black"
                          >
                            {industry.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              {/* MOBILE LOCATIONS */}
              <li className="w-full max-w-[320px]">
                <button
                  type="button"
                  onClick={() => setMobileLocations(!mobileLocations)}
                  className="w-full py-1 text-center text-black"
                  aria-expanded={mobileLocations}
                >
                  Locations {mobileLocations ? "−" : "+"}
                </button>

                <AnimatePresence>
                  {mobileLocations && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 flex flex-col gap-1 border-t border-black/10 pt-3">
                        <Link
                          href="/locations"
                          onClick={closeMobileMenu}
                          className="py-2 text-center text-sm font-semibold"
                        >
                          All Locations
                        </Link>

                        {locationLinks.map((location) => (
                          <Link
                            key={location.href}
                            href={location.href}
                            onClick={closeMobileMenu}
                            className="py-2 text-center text-sm text-gray-600 hover:text-black"
                          >
                            {location.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              <li>
                <Link href="/about" onClick={closeMobileMenu}>
                  About
                </Link>
              </li>

              <li>
                <Link href="/blog" onClick={closeMobileMenu}>
                  Blog
                </Link>
              </li>

              {/* MOBILE CTA BUTTONS */}
              <li className="w-full max-w-[280px] pt-3">
                <div className="flex flex-col gap-3">
                  <Link
                    href="/quote"
                    onClick={closeMobileMenu}
                    className="block rounded-lg border border-black bg-white py-3 text-center font-semibold !text-black transition-all hover:bg-black hover:!text-white"
                  >
                    Book a Meeting
                  </Link>

                  <Link
                    href="/quote"
                    onClick={closeMobileMenu}
                    className="block rounded-lg bg-black py-3 text-center font-semibold !text-white transition-all hover:bg-neutral-700 hover:!text-white"
                  >
                    Get a Quote
                  </Link>
                </div>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
