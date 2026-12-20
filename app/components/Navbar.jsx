"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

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

const locations = [
  {
    name: "India",
    href: "/locations/india",
    cities: [
      { name: "Hyderabad", href: "/locations/india/hyderabad" },
      { name: "Mumbai", href: "/locations/india/mumbai" },
      { name: "Bangalore", href: "/locations/india/bangalore" },
      { name: "Chennai", href: "/locations/india/chennai" },
      { name: "Delhi", href: "/locations/india/delhi" },
      { name: "Pune", href: "/locations/india/pune" },
      { name: "Kolkata", href: "/locations/india/kolkata" },
      { name: "Ahmedabad", href: "/locations/india/ahmedabad" },
      { name: "Jaipur", href: "/locations/india/jaipur" },
      { name: "Lucknow", href: "/locations/india/lucknow" },
      { name: "Chandigarh", href: "/locations/india/chandigarh" },
      { name: "Indore", href: "/locations/india/indore" },
      { name: "Nagpur", href: "/locations/india/nagpur" },
      { name: "Kochi", href: "/locations/india/kochi" },
      { name: "Coimbatore", href: "/locations/india/coimbatore" },
      { name: "Surat", href: "/locations/india/surat" },
      { name: "Visakhapatnam", href: "/locations/india/visakhapatnam" },
      { name: "Bhopal", href: "/locations/india/bhopal" },
      { name: "Vadodara", href: "/locations/india/vadodara" },
      { name: "Noida", href: "/locations/india/noida" },
      { name: "Gurugram", href: "/locations/india/gurugram" },
    ],
  },
  {
    name: "USA",
    href: "/locations/usa",
    cities: [
      { name: "New York", href: "/locations/usa/new-york" },
      { name: "Los Angeles", href: "/locations/usa/los-angeles" },
      { name: "Chicago", href: "/locations/usa/chicago" },
      { name: "San Francisco", href: "/locations/usa/san-francisco" },
      { name: "Miami", href: "/locations/usa/miami" },
      { name: "Seattle", href: "/locations/usa/seattle" },
      { name: "Austin", href: "/locations/usa/austin" },
      { name: "Boston", href: "/locations/usa/boston" },
      { name: "Dallas", href: "/locations/usa/dallas" },
      { name: "Atlanta", href: "/locations/usa/atlanta" },
      { name: "Houston", href: "/locations/usa/houston" },
      { name: "Washington DC", href: "/locations/usa/washington-dc" },
    ],
  },
  {
    name: "United Kingdom",
    href: "/locations/uk",
    cities: [
      { name: "London", href: "/locations/uk/london" },
      { name: "Manchester", href: "/locations/uk/manchester" },
      { name: "Birmingham", href: "/locations/uk/birmingham" },
      { name: "Leeds", href: "/locations/uk/leeds" },
      { name: "Glasgow", href: "/locations/uk/glasgow" },
      { name: "Edinburgh", href: "/locations/uk/edinburgh" },
      { name: "Bristol", href: "/locations/uk/bristol" },
      { name: "Liverpool", href: "/locations/uk/liverpool" },
    ],
  },
  {
    name: "Saudi Arabia",
    href: "/locations/saudi-arabia",
    cities: [
      { name: "Riyadh", href: "/locations/saudi-arabia/riyadh" },
      { name: "Jeddah", href: "/locations/saudi-arabia/jeddah" },
      { name: "Dammam", href: "/locations/saudi-arabia/dammam" },
      { name: "Mecca", href: "/locations/saudi-arabia/mecca" },
      { name: "Medina", href: "/locations/saudi-arabia/medina" },
      { name: "Khobar", href: "/locations/saudi-arabia/khobar" },
    ],
  },
  {
    name: "UAE",
    href: "/locations/uae",
    cities: [
      { name: "Dubai", href: "/locations/uae/dubai" },
      { name: "Abu Dhabi", href: "/locations/uae/abu-dhabi" },
      { name: "Sharjah", href: "/locations/uae/sharjah" },
      { name: "Ajman", href: "/locations/uae/ajman" },
    ],
  },
  {
    name: "Canada",
    href: "/locations/canada",
    cities: [
      { name: "Toronto", href: "/locations/canada/toronto" },
      { name: "Vancouver", href: "/locations/canada/vancouver" },
      { name: "Montreal", href: "/locations/canada/montreal" },
      { name: "Calgary", href: "/locations/canada/calgary" },
      { name: "Ottawa", href: "/locations/canada/ottawa" },
    ],
  },
  {
    name: "Australia",
    href: "/locations/australia",
    cities: [
      { name: "Sydney", href: "/locations/australia/sydney" },
      { name: "Melbourne", href: "/locations/australia/melbourne" },
      { name: "Brisbane", href: "/locations/australia/brisbane" },
      { name: "Perth", href: "/locations/australia/perth" },
      { name: "Adelaide", href: "/locations/australia/adelaide" },
    ],
  },
  {
    name: "Singapore",
    href: "/locations/singapore",
    cities: [
      { name: "Singapore City", href: "/locations/singapore/singapore-city" },
    ],
  },
  {
    name: "Germany",
    href: "/locations/germany",
    cities: [
      { name: "Berlin", href: "/locations/germany/berlin" },
      { name: "Munich", href: "/locations/germany/munich" },
      { name: "Frankfurt", href: "/locations/germany/frankfurt" },
      { name: "Hamburg", href: "/locations/germany/hamburg" },
    ],
  },
  {
    name: "France",
    href: "/locations/france",
    cities: [
      { name: "Paris", href: "/locations/france/paris" },
      { name: "Lyon", href: "/locations/france/lyon" },
      { name: "Marseille", href: "/locations/france/marseille" },
    ],
  },
  {
    name: "Netherlands",
    href: "/locations/netherlands",
    cities: [
      { name: "Amsterdam", href: "/locations/netherlands/amsterdam" },
      { name: "Rotterdam", href: "/locations/netherlands/rotterdam" },
    ],
  },
  {
    name: "New Zealand",
    href: "/locations/new-zealand",
    cities: [
      { name: "Auckland", href: "/locations/new-zealand/auckland" },
      { name: "Wellington", href: "/locations/new-zealand/wellington" },
    ],
  },
  {
    name: "South Africa",
    href: "/locations/south-africa",
    cities: [
      { name: "Johannesburg", href: "/locations/south-africa/johannesburg" },
      { name: "Cape Town", href: "/locations/south-africa/cape-town" },
      { name: "Durban", href: "/locations/south-africa/durban" },
    ],
  },
  {
    name: "Qatar",
    href: "/locations/qatar",
    cities: [{ name: "Doha", href: "/locations/qatar/doha" }],
  },
  {
    name: "Kuwait",
    href: "/locations/kuwait",
    cities: [{ name: "Kuwait City", href: "/locations/kuwait/kuwait-city" }],
  },
  {
    name: "Oman",
    href: "/locations/oman",
    cities: [{ name: "Muscat", href: "/locations/oman/muscat" }],
  },
  {
    name: "Bahrain",
    href: "/locations/bahrain",
    cities: [{ name: "Manama", href: "/locations/bahrain/manama" }],
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const [mobileIndustries, setMobileIndustries] = useState(false);
  const [mobileLocations, setMobileLocations] = useState(false);
  const [openCountry, setOpenCountry] = useState(null);
  const [desktopMenu, setDesktopMenu] = useState(null);

  const closeMobileMenu = () => {
    setOpen(false);
    setMobileServices(false);
    setMobileIndustries(false);
    setMobileLocations(false);
    setOpenCountry(null);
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
                  className={`${dropdown} max-h-[75vh] w-[340px] overflow-y-auto`}
                >
                  <Link
                    href="/locations"
                    className="block rounded-lg px-4 py-3 text-sm font-semibold text-black hover:bg-black/5"
                  >
                    All Global Locations →
                  </Link>

                  {locations.map((country) => (
                    <div key={country.href} className="mb-2">
                      <Link
                        href={country.href}
                        className="block rounded-lg px-4 py-2 text-sm font-bold text-black hover:bg-black/5"
                      >
                        {country.name}
                      </Link>

                      <div className="grid grid-cols-2 gap-1 px-3">
                        {country.cities.map((city) => (
                          <Link
                            key={city.href}
                            href={city.href}
                            className="rounded-md px-2 py-2 text-xs text-gray-600 transition hover:bg-black/5 hover:text-black"
                          >
                            {city.name}
                          </Link>
                        ))}
                      </div>
                    </div>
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
                          All Global Locations →
                        </Link>

                        {locations.map((country) => (
                          <div
                            key={country.href}
                            className="border-b border-black/5 pb-1"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setOpenCountry(
                                  openCountry === country.name
                                    ? null
                                    : country.name,
                                )
                              }
                              className="flex w-full items-center justify-between px-3 py-2 text-sm text-black"
                              aria-expanded={openCountry === country.name}
                            >
                              <span>{country.name}</span>
                              <span>
                                {openCountry === country.name ? "−" : "+"}
                              </span>
                            </button>

                            <AnimatePresence>
                              {openCountry === country.name && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className="grid grid-cols-2 gap-1 px-2 pb-2">
                                    <Link
                                      href={country.href}
                                      onClick={closeMobileMenu}
                                      className="col-span-2 rounded-md py-2 text-center text-xs font-semibold hover:bg-black/5"
                                    >
                                      All {country.name} Locations
                                    </Link>

                                    {country.cities.map((city) => (
                                      <Link
                                        key={city.href}
                                        href={city.href}
                                        onClick={closeMobileMenu}
                                        className="rounded-md py-2 text-center text-xs text-gray-600 hover:bg-black/5 hover:text-black"
                                      >
                                        {city.name}
                                      </Link>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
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
