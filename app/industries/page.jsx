import Image from "next/image";
import Link from "next/link";
import {
  breadcrumbs,
  ContactPanel,
  SITE_URL,
  StructuredData,
} from "../locations/parts";
import { industries } from "./data";
import { CardDrawing } from "./drawings";

const title = "Video Creation by Industry: AI and Animation";
const description =
  "AI and animated videos for fashion, food, D2C, beauty, electronics, healthcare, industrial, education, SaaS and real estate brands. Created without a shoot.";

export const metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/industries` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/industries`,
    siteName: "HipHipVideos",
    type: "website",
  },
};

const wide = "mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10";
const name =
  "font-semibold leading-[1.15] tracking-[-0.03em] underline-offset-[6px] group-hover:underline";
const short = "mt-2 text-[17px] leading-relaxed text-neutral-600";

export default function IndustriesPage() {
  const withPhoto = industries.filter((industry) => industry.card);
  const drawn = industries.filter((industry) => !industry.card);
  const last = drawn.pop();

  return (
    <div className="bg-white text-neutral-950">
      <StructuredData
        data={[
          breadcrumbs([
            ["Home", "/"],
            ["Industries", "/industries"],
          ]),
          {
            "@type": "ItemList",
            name: "Industries HipHipVideos creates videos for",
            itemListElement: industries.map((industry, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: industry.name,
              url: `${SITE_URL}${industry.href}`,
            })),
          },
        ]}
      />

      <section
        className={`${wide} flex flex-wrap items-end justify-between gap-x-16 gap-y-7 pb-12 pt-8 md:pb-16 md:pt-16 lg:flex-nowrap`}
      >
        <h1 className="max-w-[840px] text-balance text-[44px] font-semibold leading-[1.01] tracking-[-0.05em] sm:text-[62px] lg:text-[84px]">
          Video creation for your industry
        </h1>
        <p className="max-w-[420px] text-lg leading-[1.65] text-neutral-600 lg:w-[400px] lg:shrink-0">
          A lipstick, a machine and an app don’t sell the same way. Pick your
          industry to see the videos that suit it.
        </p>
      </section>

      <section aria-label="Industries" className={`${wide} grid gap-12 lg:gap-14`}>
        <div className="grid gap-x-6 gap-y-10 md:grid-cols-3">
          {withPhoto.map((industry) => (
            <Link key={industry.slug} href={industry.href} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-neutral-200 sm:rounded-3xl md:aspect-[4/5]">
                <Image
                  src={industry.card.src}
                  alt={industry.card.alt}
                  fill
                  preload
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
                  style={{ objectPosition: industry.card.position }}
                />
              </div>
              <h2 className={`mt-5 text-[26px] lg:text-[30px] ${name}`}>
                {industry.name}
              </h2>
              <p className={short}>{industry.short}</p>
            </Link>
          ))}
        </div>

        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
          {drawn.map((industry) => (
            <Link key={industry.slug} href={industry.href} className="group block">
              <div className="rounded-[20px] bg-neutral-100 p-6 transition-colors group-hover:bg-neutral-200 sm:rounded-3xl sm:p-8">
                <CardDrawing slug={industry.slug} className="w-full" />
              </div>
              <h2 className={`mt-5 text-[24px] lg:text-[26px] ${name}`}>
                {industry.name}
              </h2>
              <p className={short}>{industry.short}</p>
            </Link>
          ))}
        </div>

        <Link
          href={last.href}
          className="group grid items-center gap-6 md:grid-cols-[1.6fr_1fr] md:gap-14"
        >
          <div className="rounded-[20px] bg-neutral-100 p-6 transition-colors group-hover:bg-neutral-200 sm:rounded-3xl sm:p-8">
            <CardDrawing slug={last.slug} className="w-full" />
          </div>
          <div>
            <h2 className={`text-[26px] lg:text-[30px] ${name}`}>{last.name}</h2>
            <p className={`max-w-[380px] ${short}`}>{last.short}</p>
          </div>
        </Link>
      </section>

      <section
        className={`${wide} grid gap-7 py-20 md:py-[120px] lg:grid-cols-2 lg:gap-16`}
      >
        <h2 className="text-balance text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[46px] lg:text-[56px]">
          Don’t see your industry?
        </h2>
        <p className="max-w-[620px] text-lg leading-[1.65] text-neutral-700 sm:text-xl sm:leading-[1.6]">
          Tell us what you sell and who buys it. If it can be shown on screen,
          we can create a video for it, for up to 90% less budget than a
          conventional shoot.
        </p>
      </section>

      <ContactPanel title="Tell us what you sell" />
    </div>
  );
}
