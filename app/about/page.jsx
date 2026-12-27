import Image from "next/image";
import Link from "next/link";
import { contacts, phoneLink } from "../locations/data";

const SITE_URL = "https://www.hiphipvideos.com";

/* =========================================
   SEO
   The site layout adds "| HipHipVideos" to the title.
========================================= */

const title = "About Us: AI & Animation Video Creation Company";
const description =
  "HipHipVideos is a video creation company in Hyderabad, India. We make product ads, explainers and brand videos with AI, 2D and 3D animation. No shoot needed.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `${title} | HipHipVideos`,
    description,
    url: "/about",
    siteName: "HipHipVideos",
    type: "website",
    images: [{ url: "/about-images/hero.jpg", width: 1600, height: 900 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | HipHipVideos`,
    description,
    images: ["/about-images/hero.jpg"],
  },
};

/* =========================================
   CONTENT: edit the text here
========================================= */

const phone = { label: "+91 63010 22795", number: "916301022795" };

const weDo = [
  "Create videos from a brief, a script or a product photo",
  "Animate products, apps and ideas in 2D and 3D",
  "Generate realistic scenes and visuals with AI",
  "Add graphics and effects to footage you already have",
];

const weDont = [
  "Camera shoots or on-location filming",
  "Event or conference coverage",
  "Wedding films",
  "Videographer or crew hire",
];

const savings = [
  {
    name: "Budget",
    text: "You don’t pay for a crew, cameras, actors, travel, sets or location permits. The money goes into the video itself.",
  },
  {
    name: "Time",
    text: "No scouting, casting, shoot dates or weather delays. If a scene needs to change, we change it on screen without a reshoot.",
  },
];

const services = [
  {
    name: "Product Ads",
    text: "Ads that make physical products look their best, for social media and digital campaigns.",
    href: "/services/commercial-video-production",
  },
  {
    name: "Product Demo Videos",
    text: "Clear demonstrations of features and use, for product listings, websites and catalogues.",
    href: "/services/product-video-production",
  },
  {
    name: "Apps & SaaS Videos",
    text: "Walkthroughs, feature videos and explainers that make software easy to understand.",
    href: "/services/saas-video-production",
  },
  {
    name: "Real Estate Videos",
    text: "Project launches, architectural visualisation and property promos.",
    href: "/services/real-estate-video-production",
  },
  {
    name: "Franchise Videos",
    text: "Present your business model and opportunity to future franchise partners.",
    href: "/services/franchise-videos",
  },
  {
    name: "Pitch Videos",
    text: "Tell your startup or proposal story to investors and decision makers.",
    href: "/services/pitch-videos",
  },
  {
    name: "Business Explainers",
    text: "Services, processes and brand stories, explained simply.",
    href: "/services/explainer-videos",
  },
];

const steps = [
  {
    name: "Brief",
    text: "You tell us about your product, your audience and what the video should achieve.",
  },
  {
    name: "Script",
    text: "We write the message and agree the length, tone and language with you.",
  },
  {
    name: "Storyboard",
    text: "You see the video scene by scene and approve the look before we create it.",
  },
  {
    name: "Creation",
    text: "We build every scene with AI, animation and motion graphics.",
  },
  {
    name: "Review",
    text: "You share your feedback and we refine the visuals, voice and music.",
  },
  {
    name: "Delivery",
    text: "You receive the final files, sized for each platform you need.",
  },
];

const work = [
  {
    name: "Hidesign",
    kind: "Product ad",
    image: "/about-images/bag.jpg",
    alt: "Tan leather handbag on a white stand",
  },
  {
    name: "Borosil",
    kind: "Product ad",
    image: "/about-images/dine.jpg",
    alt: "Glass dish being served at a family dinner table",
  },
  {
    name: "Sleepy Owl",
    kind: "Product ad",
    image: "/about-images/coffee.jpg",
    alt: "Man drinking coffee in morning light",
  },
  {
    name: "Neeman’s",
    kind: "Product ad",
    image: "/about-images/shoe.jpg",
    alt: "Close-up of a knitted slip-on shoe",
  },
];

// The contact numbers come from app/locations/data.js
const places = [
  {
    name: "United States",
    cities: "New York, San Francisco, Los Angeles, Austin, Miami",
    sectors: "SaaS, technology, D2C brands, startups and advertising",
    slug: "usa",
  },
  {
    name: "United Arab Emirates",
    cities: "Dubai, Abu Dhabi, Sharjah",
    sectors: "Real estate, luxury brands, corporate businesses and e-commerce",
    slug: "uae",
  },
  {
    name: "United Kingdom",
    cities: "London, Manchester, Birmingham",
    sectors: "SaaS, fashion, e-commerce and corporate brands",
    slug: "uk",
  },
  {
    name: "Saudi Arabia",
    cities: "Riyadh, Jeddah",
    sectors: "Real estate, hospitality, corporate brands and advertising",
    slug: "saudi-arabia",
  },
];

const faqs = [
  {
    question: "Is HipHipVideos a video production company?",
    answer:
      "Not in the traditional sense. We are a video creation company. We make videos with AI, animation and motion graphics, as an alternative to hiring a video production company and organising a shoot.",
  },
  {
    question: "Do you shoot videos?",
    answer:
      "No. We don’t offer camera shoots, event coverage or videography. If you already have footage, we can add graphics and effects to it.",
  },
  {
    question: "How can it cost up to 90% less?",
    answer:
      "A shoot needs crew, equipment, actors, travel and locations. We create everything digitally, so those costs don’t apply. Your exact saving depends on the length, style and complexity of the video.",
  },
  {
    question: "How long does a video take?",
    answer:
      "It can take as little as 10% of the time a conventional shoot needs. We confirm a delivery date with your quote, before any work starts.",
  },
  {
    question: "Do you work with clients outside India?",
    answer:
      "Yes. We work online with clients worldwide, and have local contacts in the United States, the United Kingdom, the UAE and Saudi Arabia.",
  },
  {
    question: "What do you need from me to start?",
    answer:
      "A short brief is enough. Product photos, a logo, a website link or an example of a video you like all help.",
  },
];

/* =========================================
   STRUCTURED DATA for Google and AI search
========================================= */

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about#page`,
      url: `${SITE_URL}/about`,
      name: title,
      description,
      mainEntity: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "About",
          item: `${SITE_URL}/about`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

/* =========================================
   SHARED STYLES
========================================= */

const container = "mx-auto w-full max-w-[1296px] px-6 py-16 md:py-24";
const heading =
  "text-balance text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[46px] lg:text-[60px]";
const bigHeading =
  "text-balance text-[40px] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-[54px] lg:text-[76px]";
// The "!" is needed because globals.css sets a colour on every link.
const buttonWhite =
  "inline-flex min-h-[54px] items-center rounded-full bg-white px-7 text-base font-semibold text-black! transition-colors hover:bg-neutral-200";
const buttonOutline =
  "inline-flex min-h-[54px] items-center rounded-full border border-white/60 px-7 text-base font-semibold transition-colors hover:bg-white/10";

/* =========================================
   PAGE
========================================= */

export default function AboutPage() {
  return (
    <div className="bg-white text-neutral-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* 1. HERO */}
      <section className="px-3 pt-1 sm:px-5 md:px-6">
        <div className="relative isolate flex min-h-[620px] items-end overflow-hidden rounded-[20px] bg-[#0f0e0f] text-white sm:rounded-[28px] md:rounded-[32px] lg:min-h-[680px]">
          <div className="absolute inset-y-0 right-[-14%] -z-10 w-[114%] md:w-[94%]">
            <Image
              src="/about-images/hero.jpg"
              alt="Close-up of a jewelled ring, a frame from a HipHipVideos product ad"
              fill
              preload
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 hidden bg-[linear-gradient(to_right,#0f0e0f_21%,rgba(15,14,15,0.72)_42%,rgba(15,14,15,0)_66%)] md:block"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#0f0e0f_38%,rgba(15,14,15,0.62)_62%,rgba(15,14,15,0)_95%)] md:bg-[linear-gradient(to_top,rgba(15,14,15,0.7),rgba(15,14,15,0)_45%)]"
          />

          <div className="flex max-w-[780px] flex-col md:max-w-[62%] xl:max-w-[780px] gap-7 p-6 pb-10 sm:p-10 lg:p-[72px]">
            <h1 className="text-balance text-[42px] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-[54px] xl:text-[72px]">
              The video creation company that skips the shoot
            </h1>
            <p className="max-w-[520px] text-[17px] leading-relaxed text-neutral-200 sm:text-lg">
              HipHipVideos makes product ads, explainers and brand videos with
              AI, 2D and 3D animation. No camera crew, no locations, no shoot
              days.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/quote" className={buttonWhite}>
                Get a Free Quote
              </Link>
              <Link href="/portfolio" className={buttonOutline}>
                See Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE */}
      <section
        className={`${container} grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-20`}
      >
        <h2 className="text-[22px] font-semibold tracking-tight">Who we are</h2>
        <div className="flex flex-col gap-8">
          <p className="text-[26px] font-medium leading-[1.24] tracking-[-0.03em] sm:text-[34px] lg:text-[42px]">
            HipHipVideos is an AI and animation video creation company based in
            Hyderabad, India. We help brands, startups and businesses show what
            they sell and explain how it works.
          </p>
          <p className="max-w-[720px] text-lg leading-[1.7] text-neutral-600">
            Everything is made on screen, by our creative team. We work remotely
            with clients in India, the United States, the United Kingdom, the
            UAE and Saudi Arabia, from the first idea to the final file.
          </p>
        </div>
      </section>

      {/* 3. CREATION, NOT PRODUCTION */}
      <section className="bg-neutral-100">
        <div className={container}>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-16">
            <h2 className={`${heading} max-w-[680px]`}>
              Video creation, not video production
            </h2>
            <p className="max-w-[440px] text-lg leading-[1.65] text-neutral-600">
              A traditional video production company brings cameras to a
              location. We build your video digitally, so there is nothing to
              film.
            </p>
          </div>
          <div className="mt-11 grid gap-5 md:grid-cols-2">
            <div className="rounded-[28px] bg-neutral-950 p-7 text-white sm:p-10">
              <h3 className="mb-7 text-[28px] font-semibold tracking-[-0.03em]">
                What we do
              </h3>
              <ul className="text-[17px] sm:text-lg">
                {weDo.map((item) => (
                  <li key={item} className="border-t border-neutral-700 py-4">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[28px] bg-white p-7 sm:p-10">
              <h3 className="mb-7 text-[28px] font-semibold tracking-[-0.03em]">
                What we don’t do
              </h3>
              <ul className="text-[17px] text-neutral-600 sm:text-lg">
                {weDont.map((item) => (
                  <li key={item} className="border-t border-neutral-200 py-4">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BUDGET AND TIME */}
      <section className="bg-neutral-950 text-white">
        <div className={container}>
          <h2 className={bigHeading}>
            Up to 90% less budget.
            <br />
            In as little as 10% of the time.
          </h2>
          <div className="mt-12 grid gap-14 md:grid-cols-2 lg:gap-[72px]">
            {savings.map((item) => (
              <div key={item.name} className="flex flex-col gap-5">
                <h3 className="text-2xl font-semibold tracking-tight">
                  {item.name}
                </h3>
                <div>
                  <p className="mb-2 text-neutral-400">Conventional shoot</p>
                  <div className="h-11 rounded-xl bg-neutral-700" />
                </div>
                <div>
                  <p className="mb-2">HipHipVideos</p>
                  <div className="h-11 w-[10%] rounded-xl bg-white" />
                </div>
                <p className="mt-2 text-[17px] leading-[1.65] text-neutral-400">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-sm leading-relaxed text-neutral-400">
            Compared with a conventional live-action shoot for a similar video.
            Actual savings depend on length, style and complexity.
          </p>
        </div>
      </section>

      {/* 5. HOW WE CREATE */}
      <section className={container}>
        <h2 className={`${heading} max-w-[760px]`}>
          Five ways we bring an idea to screen
        </h2>
        <div className="mt-11 grid gap-5 md:grid-cols-6">
          <article className="relative isolate flex min-h-[340px] items-end overflow-hidden rounded-[28px] bg-neutral-950 text-white md:col-span-3">
            <Image
              src="/about-images/ai-visuals.jpg"
              alt="Realistic portrait of a man wearing headphones"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="-z-10 object-cover object-[60%_30%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 to-transparent to-65%"
            />
            <div className="p-7 sm:p-8">
              <h3 className="text-[26px] font-semibold tracking-[-0.03em]">
                AI video and visuals
              </h3>
              <p className="mt-2 leading-relaxed text-neutral-200">
                Realistic people, places and products, directed shot by shot.
              </p>
            </div>
          </article>

          <article className="relative isolate flex min-h-[340px] items-end overflow-hidden rounded-[28px] bg-neutral-950 text-white md:col-span-3">
            <Image
              src="/about-images/animation-3d.jpg"
              alt="Animated astronaut walking across a desert planet"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="-z-10 object-cover object-[20%_50%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 to-transparent to-65%"
            />
            <div className="p-7 sm:p-8">
              <h3 className="text-[26px] font-semibold tracking-[-0.03em]">
                3D animation
              </h3>
              <p className="mt-2 leading-relaxed text-neutral-200">
                Products and worlds seen from any angle, inside and out.
              </p>
            </div>
          </article>

          <article className="flex flex-col justify-between gap-8 rounded-[28px] bg-neutral-100 p-7 sm:p-8 md:col-span-2">
            <svg viewBox="0 0 320 160" aria-hidden="true" className="w-full">
              <path
                d="M10 140C60 10 110 10 150 140C175 65 210 65 235 140C250 100 272 100 288 140"
                fill="none"
                stroke="#a3a3a3"
                strokeWidth="2"
                strokeDasharray="4 7"
              />
              <path d="M0 152H320" stroke="#0a0a0a" strokeWidth="2" />
              <circle cx="80" cy="44" r="18" fill="#d4d4d4" />
              <circle cx="192" cy="86" r="18" fill="#8a8a8a" />
              <circle cx="290" cy="133" r="18" fill="#0a0a0a" />
            </svg>
            <div>
              <h3 className="text-2xl font-semibold tracking-[-0.03em]">
                2D animation
              </h3>
              <p className="mt-2 leading-relaxed text-neutral-600">
                Characters and scenes that make a complex idea simple.
              </p>
            </div>
          </article>

          <article className="flex flex-col justify-between gap-8 rounded-[28px] bg-neutral-950 p-7 text-white sm:p-8 md:col-span-2">
            <svg viewBox="0 0 320 160" aria-hidden="true" className="w-full">
              <rect x="0" y="96" width="40" height="64" rx="8" fill="#404040" />
              <rect x="56" y="64" width="40" height="96" rx="8" fill="#666" />
              <rect x="112" y="80" width="40" height="80" rx="8" fill="#404040" />
              <rect x="168" y="36" width="40" height="124" rx="8" fill="#a3a3a3" />
              <rect x="224" y="52" width="40" height="108" rx="8" fill="#666" />
              <rect x="280" y="4" width="40" height="156" rx="8" fill="#fff" />
            </svg>
            <div>
              <h3 className="text-2xl font-semibold tracking-[-0.03em]">
                Motion graphics
              </h3>
              <p className="mt-2 leading-relaxed text-neutral-400">
                Text, data and app screens that move with a purpose.
              </p>
            </div>
          </article>

          <article className="flex flex-col justify-between gap-8 rounded-[28px] bg-neutral-100 p-7 sm:p-8 md:col-span-2">
            <svg viewBox="0 0 320 160" aria-hidden="true" className="w-full">
              <rect x="1" y="1" width="318" height="158" rx="14" fill="#d9d9d9" />
              <path
                d="M1 128L90 74L150 112L214 52L319 124V145A14 14 0 0 1 305 159H15A14 14 0 0 1 1 145Z"
                fill="#8a8a8a"
              />
              <path
                d="M178 44V24H198M230 24H250V44M250 76V96H230M198 96H178V76M214 50V70M204 60H224"
                fill="none"
                stroke="#0a0a0a"
                strokeWidth="3"
              />
            </svg>
            <div>
              <h3 className="text-2xl font-semibold tracking-[-0.03em]">
                Effects on real footage
              </h3>
              <p className="mt-2 leading-relaxed text-neutral-600">
                Send us clips you already have. We add the graphics and effects.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* 6. WHAT WE CREATE */}
      <section className="bg-neutral-950 text-white">
        <div className={container}>
          <h2 className={heading}>What we create</h2>
          <ul className="mt-11 border-b border-neutral-700">
            {services.map((service, index) => (
              <li key={service.name} className="border-t border-neutral-700">
                <Link
                  href={service.href}
                  className="grid grid-cols-[28px_minmax(0,1fr)] items-center gap-x-4 gap-y-2 px-1 py-5 transition-colors hover:bg-white/5 md:grid-cols-[56px_minmax(0,5fr)_minmax(0,6fr)_24px] md:gap-x-6 md:px-3"
                >
                  <span className="text-neutral-400">{index + 1}</span>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em] lg:text-[34px] lg:leading-tight">
                    {service.name}
                  </h3>
                  <p className="col-start-2 text-[17px] leading-relaxed text-neutral-400 md:col-start-auto">
                    {service.text}
                  </p>
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="hidden h-6 w-6 md:block"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. PROCESS */}
      <section className={container}>
        <h2 className={`${heading} max-w-[760px]`}>
          From brief to finished video in six steps
        </h2>
        <ol className="mt-11 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.name} className="border-t-2 border-neutral-950 pt-5">
              <h3 className="text-2xl font-semibold tracking-[-0.03em]">
                <span className="mr-3 text-neutral-500">{index + 1}</span>
                {step.name}
              </h3>
              <p className="mt-2.5 text-[17px] leading-[1.65] text-neutral-600">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* 8. SELECTED WORK */}
      <section className="px-3 sm:px-5 md:px-6">
        <div className="rounded-[20px] bg-neutral-100 px-5 py-10 sm:rounded-[28px] sm:p-10 md:rounded-[32px] lg:p-[72px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className={heading}>Selected work</h2>
            <Link
              href="/portfolio"
              className="inline-flex min-h-[50px] items-center rounded-full border border-neutral-950 px-6 font-semibold transition-colors hover:bg-neutral-200"
            >
              View Full Portfolio
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-5">
            {work.map((item) => (
              <Link key={item.name} href="/portfolio" className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-neutral-950">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 90vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-full bg-white"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#0a0a0a">
                      <path d="M7 4.5v15l12-7.5z" />
                    </svg>
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">
                  {item.name}
                </h3>
                <p className="text-neutral-600">{item.kind}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. LOCATIONS */}
      <section className={container}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-16">
          <h2 className={`${heading} max-w-[800px]`}>
            Made in Hyderabad, with local contacts in four markets
          </h2>
          <p className="max-w-[440px] text-lg leading-[1.65] text-neutral-600">
            Tell us where you are and we’ll put you in touch with the right
            person. Every video is created by our team in Hyderabad and
            delivered online.
          </p>
        </div>
        <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {places.map((place) => (
            <div
              key={place.name}
              className="flex flex-col gap-3.5 rounded-3xl border border-neutral-300 p-7"
            >
              <h3 className="text-2xl font-semibold leading-tight tracking-[-0.03em]">
                {place.name}
              </h3>
              <p className="leading-relaxed">{place.cities}</p>
              <p className="flex-1 leading-relaxed text-neutral-600">
                {place.sectors}
              </p>
              <p className="border-t border-neutral-200 pt-3.5 font-semibold">
                {phoneLink(contacts[place.slug]) ? (
                  <a href={phoneLink(contacts[place.slug])}>
                    {contacts[place.slug]}
                  </a>
                ) : (
                  contacts[place.slug]
                )}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-col gap-4 rounded-3xl bg-neutral-950 p-7 text-white lg:flex-row lg:items-center lg:gap-12 lg:px-8">
          <h3 className="text-2xl font-semibold tracking-[-0.03em]">
            India (head office)
          </h3>
          <p className="flex-1 leading-relaxed text-neutral-300">
            Sattva Magnus Commercial Building, Shaikpet, Jubilee Hills,
            Hyderabad, Telangana 500008
          </p>
          <a href={`tel:+${phone.number}`} className="text-lg font-semibold">
            {phone.label}
          </a>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="bg-neutral-100">
        <div
          className={`${container} grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20`}
        >
          <h2 className={heading}>Questions people ask us</h2>
          <div className="border-b border-neutral-300">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group border-t border-neutral-300"
              >
                <summary className="flex min-h-[76px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold tracking-tight focus-visible:outline-neutral-950 sm:text-xl [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0 transition-transform group-open:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p className="pb-7 pr-6 text-[17px] leading-[1.7] text-neutral-600 sm:pr-12">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 11. START YOUR PROJECT */}
      <section className="px-3 py-6 sm:px-5 md:px-6">
        <div className="relative isolate flex min-h-[440px] items-center justify-center overflow-hidden rounded-[20px] bg-neutral-950 text-center text-white sm:rounded-[28px] md:rounded-[32px]">
          <Image
            src="/about-images/weave.jpg"
            alt=""
            fill
            sizes="100vw"
            className="-z-10 object-cover grayscale"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/70" />
          <div className="flex flex-col items-center gap-7 px-6 py-16">
            <h2 className={`${bigHeading} max-w-[820px]`}>
              Tell us your idea. We’ll create the video.
            </h2>
            <p className="max-w-[560px] text-lg leading-[1.65] text-neutral-200">
              Share your product, goal and deadline. We’ll reply with a creative
              approach and a quote.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/quote" className={buttonWhite}>
                Get a Free Quote
              </Link>
              <a
                href={`https://wa.me/${phone.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonOutline}
              >
                WhatsApp Us
              </a>
              <a href={`tel:+${phone.number}`} className={buttonOutline}>
                Call {phone.label}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
