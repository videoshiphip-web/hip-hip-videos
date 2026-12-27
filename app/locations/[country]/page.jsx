import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { countries, getCountry } from "../content";
import { contacts } from "../data";
import {
  SITE_URL,
  breadcrumbs,
  buttonBlack,
  buttonLine,
  container,
  ContactPanel,
  Faqs,
  faqSchema,
  heading,
  SelectedWork,
  StructuredData,
  VideoCards,
} from "../parts";

export const dynamicParams = false;

export function generateStaticParams() {
  return countries.map((country) => ({ country: country.slug }));
}

export async function generateMetadata({ params }) {
  const { country: slug } = await params;
  const country = getCountry(slug);

  if (!country) return {};

  const path = `/locations/${country.slug}`;
  const share = {
    title: `${country.metaTitle} | HipHipVideos`,
    description: country.metaDescription,
  };

  return {
    title: country.metaTitle,
    description: country.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      ...share,
      url: path,
      siteName: "HipHipVideos",
      type: "website",
      images: [country.image],
    },
    twitter: { ...share, card: "summary_large_image", images: [country.image] },
  };
}

export default async function CountryPage({ params }) {
  const { country: slug } = await params;
  const country = getCountry(slug);

  if (!country) notFound();

  const path = `/locations/${country.slug}`;

  return (
    <div lang={country.lang} className="bg-white text-neutral-950">
      <StructuredData
        data={[
          {
            "@type": "Service",
            name: country.heading,
            serviceType: "AI and animated video creation",
            description: country.metaDescription,
            url: `${SITE_URL}${path}`,
            provider: { "@id": `${SITE_URL}/#business` },
            areaServed: { "@type": "Country", name: country.schemaName },
          },
          breadcrumbs([
            ["Home", ""],
            ["Locations", "/locations"],
            [country.name, path],
          ]),
          faqSchema(country.faqs),
        ]}
      />

      {/* 1. HERO */}
      <section className="px-3 pt-8 sm:px-5 md:px-6 md:pt-14">
        <div className="mx-auto flex w-full max-w-[1344px] flex-col justify-between gap-8 px-3 sm:px-4 lg:flex-row lg:items-end lg:gap-16 lg:px-6">
          <h1 className="max-w-[800px] text-balance text-[42px] font-semibold leading-[1.03] tracking-[-0.045em] sm:text-[56px] lg:text-[64px] xl:text-[78px]">
            {country.heading}
          </h1>
          <div className="max-w-[560px] lg:w-[420px] lg:shrink-0">
            <p className="text-[17px] leading-[1.65] text-neutral-600 sm:text-lg">
              {country.intro}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/quote" className={buttonBlack}>
                Get a Free Quote
              </Link>
              <Link href="/portfolio" className={buttonLine}>
                See Our Work
              </Link>
            </div>
          </div>
        </div>
        <div className="relative mt-10 h-[340px] overflow-hidden rounded-[20px] bg-neutral-200 sm:h-[440px] sm:rounded-[28px] md:mt-14 md:rounded-[32px] lg:h-[580px]">
          <Image
            src={country.image}
            alt={country.imageAlt}
            fill
            preload
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: country.imagePosition }}
          />
        </div>
      </section>

      {/* 2. WHY WORK WITH US */}
      <section className={container}>
        <h2 className={`${heading} max-w-[820px]`}>{country.whyHeading}</h2>
        <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
          {country.why.map((item) => (
            <div key={item.title} className="border-t-2 border-neutral-950 pt-6">
              <h3 className="text-[30px] font-semibold leading-[1.1] tracking-[-0.04em] lg:text-[40px]">
                {item.title}
              </h3>
              <p className="mt-3.5 text-[17px] leading-[1.65] text-neutral-600">
                {item.text}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-12 text-sm leading-relaxed text-neutral-600">
          Budget and time are compared with a conventional live-action shoot for
          a similar video. Actual savings depend on length, style and
          complexity.
        </p>
      </section>

      {/* 3. INDUSTRIES */}
      <section className="bg-neutral-950 text-white">
        <div className={container}>
          <h2 className={heading}>Industries we focus on</h2>
          <ul className="mt-12 border-b border-neutral-700">
            {country.industries.map((industry) => (
              <li
                key={industry.name}
                className="grid items-center gap-x-8 gap-y-2.5 border-t border-neutral-700 py-7 md:grid-cols-[5fr_6fr]"
              >
                <h3 className="text-[30px] font-semibold leading-[1.08] tracking-[-0.04em] lg:text-[46px]">
                  {industry.name}
                </h3>
                <p className="text-[17px] leading-relaxed text-neutral-400 sm:text-lg">
                  {industry.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. VIDEOS WE CREATE */}
      <section className={container}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className={`${heading} max-w-[700px]`}>{country.videosHeading}</h2>
          <Link href="/services" className={buttonLine}>
            See All Services
          </Link>
        </div>
        <VideoCards videos={country.videos} />
      </section>

      {/* 5. SELECTED WORK */}
      <SelectedWork items={country.work} />

      {/* 6. HOW WE WORK TOGETHER */}
      <section className={container}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-16">
          <h2 className={`${heading} max-w-[700px]`}>{country.timeHeading}</h2>
          <p className="max-w-[460px] text-lg leading-[1.65] text-neutral-600">
            {country.timeText}
          </p>
        </div>

        {country.clocks.length > 0 && (
          <div className="mt-12 rounded-[28px] bg-neutral-950 p-7 text-white sm:p-12">
            <div
              className={`grid gap-8 sm:grid-cols-2 ${
                country.clocks.length > 2 ? "lg:grid-cols-4" : ""
              }`}
            >
              {country.clocks.map((clock) => (
                <div key={clock.place}>
                  <p className="text-neutral-400">{clock.place}</p>
                  <p className="mt-2 text-[44px] font-semibold leading-[1.1] tracking-[-0.04em]">
                    {clock.time}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-sm leading-relaxed text-neutral-400">
              {country.timeNote}
            </p>
          </div>
        )}

        <div className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {country.working.map((item) => (
            <div key={item.title}>
              <h3 className="text-2xl font-semibold tracking-[-0.03em]">
                {item.title}
              </h3>
              <p className="mt-2 text-[17px] leading-[1.65] text-neutral-600">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. CITIES */}
      <section className="bg-neutral-100">
        <div
          className={`${container} grid gap-10 lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-20`}
        >
          <div>
            <h2 className={heading}>Cities we serve</h2>
            <p className="mt-5 max-w-[400px] text-lg leading-[1.65] text-neutral-600">
              {country.citiesText}
            </p>
          </div>
          <ul className="flex flex-wrap gap-3 text-[22px] font-semibold tracking-[-0.03em] lg:text-[28px]">
            {country.cities.map((city) => (
              <li key={city}>
                {city === "Hyderabad" ? (
                  <Link
                    href="/locations/india/hyderabad"
                    className="block rounded-full bg-neutral-950 px-6 py-3.5 text-white! transition-colors hover:bg-neutral-700 lg:px-8 lg:py-4"
                  >
                    {city}
                  </Link>
                ) : (
                  <span className="block rounded-full bg-white px-6 py-3.5 lg:px-8 lg:py-4">
                    {city}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. FAQ */}
      <Faqs title={country.faqHeading} items={country.faqs} />

      {/* 9. TALK TO US */}
      <ContactPanel
        title={country.ctaHeading}
        local={
          country.slug === "india"
            ? null
            : { label: country.contactLabel, phone: contacts[country.slug] }
        }
      />
    </div>
  );
}
