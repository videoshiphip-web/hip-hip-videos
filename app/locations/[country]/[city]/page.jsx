import Link from "next/link";
import { countries, hyderabadFaqs, hyderabadWork } from "../../content";
import { headOffice, phoneLink } from "../../data";
import {
  SITE_URL,
  breadcrumbs,
  buttonLine,
  container,
  ContactPanel,
  Faqs,
  faqSchema,
  heading,
  SelectedWork,
  StructuredData,
} from "../../parts";

/* =========================================
   HYDERABAD PAGE
   This is the only city page. next.config.ts sends
   the old city addresses to their country page.
========================================= */

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ country: "india", city: "hyderabad" }];
}

const path = "/locations/india/hyderabad";
const title = "Video Creation Company in Hyderabad: AI & Animation";
const description =
  "HipHipVideos is a video creation company in Jubilee Hills, Hyderabad. We make product ads, demos, real estate videos and explainers with AI and animation.";

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title: `${title} | HipHipVideos`,
    description,
    url: path,
    siteName: "HipHipVideos",
    type: "website",
    images: ["/location-images/india.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | HipHipVideos`,
    description,
    images: ["/location-images/india.jpg"],
  },
};

const mapQuery = encodeURIComponent(
  "Sattva Magnus, Shaikpet, Jubilee Hills, Hyderabad, Telangana 500008",
);

const services = [
  ["Product Ads", "/services/commercial-video-production"],
  ["Product Demo Videos", "/services/product-video-production"],
  ["Apps & SaaS Videos", "/services/saas-video-production"],
  ["Real Estate Videos", "/services/real-estate-video-production"],
  ["Franchise Videos", "/services/franchise-videos"],
  ["Pitch Videos", "/services/pitch-videos"],
  ["Business Explainers", "/services/explainer-videos"],
];

const reasons = [
  {
    title: "Meet the team",
    text: "Sit down with us to plan your video. Please call first, so that the right person is there.",
  },
  {
    title: "No shoot to organise",
    text: "We create everything on screen, so you don’t need a studio, a crew or a location in the city.",
  },
  {
    title: "Direct contact",
    text: "Call or message the people who are working on your video, from the brief to the final file.",
  },
];

export default function HyderabadPage() {
  return (
    <div className="bg-white text-neutral-950">
      <StructuredData
        data={[
          {
            "@type": "Service",
            name: "Video creation in Hyderabad",
            serviceType: "AI and animated video creation",
            description,
            url: `${SITE_URL}${path}`,
            provider: { "@id": `${SITE_URL}/#business` },
            areaServed: { "@type": "City", name: "Hyderabad" },
          },
          breadcrumbs([
            ["Home", ""],
            ["Locations", "/locations"],
            ["India", "/locations/india"],
            ["Hyderabad", path],
          ]),
          faqSchema(hyderabadFaqs),
        ]}
      />

      {/* 1. HERO WITH MAP */}
      <section className="px-3 pt-1 sm:px-5 md:px-6">
        <div className="grid overflow-hidden rounded-[20px] bg-neutral-950 text-white sm:rounded-[28px] md:rounded-[32px] lg:grid-cols-2">
          <div className="flex flex-col justify-between gap-12 p-6 py-10 sm:p-10 lg:min-h-[640px] lg:p-16">
            <div>
              <h1 className="text-balance text-[42px] font-semibold leading-[1.03] tracking-[-0.045em] sm:text-[54px] xl:text-[68px]">
                Video creation company in Hyderabad
              </h1>
              <p className="mt-6 max-w-[520px] text-[17px] leading-[1.65] text-neutral-300 sm:text-lg">
                Our creative team works from Jubilee Hills. We make product ads,
                demos and explainers with AI and animation, for companies in
                Hyderabad and around the world.
              </p>
            </div>
            <div>
              <address className="max-w-[460px] border-t border-neutral-700 pt-6 text-[17px] not-italic leading-relaxed text-neutral-300">
                {headOffice.address}
              </address>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={phoneLink(headOffice.phone)}
                  className="inline-flex min-h-[54px] items-center rounded-full bg-white px-7 font-semibold text-black! transition-colors hover:bg-neutral-200"
                >
                  Call {headOffice.phone}
                </a>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[54px] items-center rounded-full border border-white/50 px-7 font-semibold transition-colors hover:bg-white/10"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
          <iframe
            title="Map showing the HipHipVideos office in Hyderabad"
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[360px] w-full border-0 bg-neutral-800 grayscale lg:h-full"
          />
        </div>
      </section>

      {/* 2. WHY LOCAL */}
      <section className={container}>
        <h2 className={`${heading} max-w-[760px]`}>
          Your video team, right here in the city
        </h2>
        <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
          {reasons.map((item) => (
            <div key={item.title} className="border-t-2 border-neutral-950 pt-6">
              <h3 className="text-[30px] font-semibold leading-[1.1] tracking-[-0.04em]">
                {item.title}
              </h3>
              <p className="mt-3 text-[17px] leading-[1.65] text-neutral-600">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SERVICES */}
      <section className="bg-neutral-950 text-white">
        <div
          className={`${container} grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20`}
        >
          <div>
            <h2 className={heading}>What we create</h2>
            <p className="mt-6 max-w-[420px] text-lg leading-[1.65] text-neutral-400">
              Up to 90% less budget, and in as little as 10% of the time of a
              conventional shoot. Actual savings depend on length, style and
              complexity.
            </p>
          </div>
          <ul className="border-b border-neutral-700">
            {services.map(([name, href]) => (
              <li key={href} className="border-t border-neutral-700">
                <Link
                  href={href}
                  className="flex items-center justify-between gap-6 px-1 py-5 text-2xl font-semibold tracking-[-0.03em] transition-colors hover:bg-white/5 lg:text-[32px]"
                >
                  {name}
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0"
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

      {/* 4. WORK */}
      <div className="pt-16 md:pt-24">
        <SelectedWork items={hyderabadWork} />
      </div>

      {/* 5. FAQ */}
      <Faqs title="Questions about our Hyderabad office" items={hyderabadFaqs} />

      {/* 6. OTHER LOCATIONS */}
      <section className="bg-neutral-100">
        <div
          className={`${container} flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between`}
        >
          <h2 className="text-[30px] font-semibold tracking-[-0.03em]">
            We also work with clients in
          </h2>
          <div className="flex flex-wrap gap-3">
            {countries.map((country) => (
              <Link
                key={country.slug}
                href={`/locations/${country.slug}`}
                className={buttonLine}
              >
                {country.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-6">
        <ContactPanel title="Come and see how we do it" />
      </div>
    </div>
  );
}
