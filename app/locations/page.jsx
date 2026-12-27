import Image from "next/image";
import Link from "next/link";
import { countries } from "./content";
import { headOffice, phoneLink } from "./data";
import {
  breadcrumbs,
  buttonBlack,
  container,
  ContactPanel,
  StructuredData,
} from "./parts";

const title = "Where We Work: US, UK, UAE, Saudi Arabia & India";
const description =
  "HipHipVideos creates AI and animated videos in Hyderabad for clients in the United States, United Kingdom, UAE, Saudi Arabia and India. Find your country.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/locations" },
  openGraph: {
    title: `${title} | HipHipVideos`,
    description,
    url: "/locations",
    siteName: "HipHipVideos",
    type: "website",
    images: ["/location-images/usa.jpg"],
  },
};

export default function LocationsPage() {
  return (
    <div className="bg-white text-neutral-950">
      <StructuredData
        data={[
          breadcrumbs([
            ["Home", ""],
            ["Locations", "/locations"],
          ]),
        ]}
      />

      <section className={`${container} pb-0! md:pb-0!`}>
        <h1 className="max-w-[960px] text-balance text-[42px] font-semibold leading-[1.03] tracking-[-0.045em] sm:text-[56px] lg:text-[78px]">
          Made in Hyderabad, for brands around the world
        </h1>
        <p className="mt-7 max-w-[600px] text-lg leading-[1.65] text-neutral-600">
          We create AI and animated videos online, so distance makes no
          difference. Choose your country to see how we work with companies like
          yours.
        </p>
      </section>

      <section className={container}>
        <div className="grid gap-5 md:grid-cols-6">
          {countries.map((country, index) => (
            <Link
              key={country.slug}
              href={`/locations/${country.slug}`}
              className={`group relative isolate flex min-h-[340px] items-end overflow-hidden rounded-[28px] bg-neutral-950 text-white! lg:min-h-[400px] ${
                index < 2 ? "md:col-span-3" : "md:col-span-2"
              }`}
            >
              <Image
                src={country.image}
                alt=""
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="-z-10 object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ objectPosition: country.imagePosition }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/45 to-black/10"
              />
              <div className="p-7 sm:p-8">
                <h2 className="text-[30px] font-semibold leading-tight tracking-[-0.03em] lg:text-[36px]">
                  {country.name}
                </h2>
                <p className="mt-2 leading-relaxed text-neutral-200">
                  {country.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-5 grid gap-8 rounded-[28px] bg-neutral-100 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
          <div>
            <h2 className="text-[30px] font-semibold leading-tight tracking-[-0.03em] lg:text-[36px]">
              Hyderabad head office
            </h2>
            <p className="mt-3 max-w-[560px] text-[17px] leading-relaxed text-neutral-600">
              {headOffice.address}
            </p>
            <a
              href={phoneLink(headOffice.phone)}
              className="mt-3 inline-block text-lg font-semibold"
            >
              {headOffice.phone}
            </a>
          </div>
          <div>
            <Link href="/locations/india/hyderabad" className={buttonBlack}>
              Visit the Hyderabad Page
            </Link>
          </div>
        </div>
      </section>

      <ContactPanel title="Not sure where to start? Just ask" />
    </div>
  );
}
