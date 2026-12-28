import Image from "next/image";
import Link from "next/link";
import { caseStudies } from "../case-studies/data";
import { wide } from "../case-studies/parts";
import { headOffice } from "../locations/data";
import { breadcrumbs, SITE_URL, StructuredData } from "../locations/parts";
import PortfolioFilms from "./PortfolioFilms";

const title = "Video Portfolio: AI Product Ads and Concept Films";
const description =
  "Watch product ads and concept films created by HipHipVideos with AI and animation, without a shoot. See the style, then ask for a quote for your own.";

export const metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/portfolio` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/portfolio`,
    siteName: "HipHipVideos",
    type: "website",
    images: [`${SITE_URL}/case-study-media/borosil-cover.jpg`],
  },
};

export default function PortfolioPage() {
  return (
    <div className="-mt-10 bg-neutral-950 pt-2.5 text-white">
      <StructuredData
        data={[
          breadcrumbs([
            ["Home", "/"],
            ["Portfolio", "/portfolio"],
          ]),
          {
            "@type": "CollectionPage",
            name: title,
            description,
            url: `${SITE_URL}/portfolio`,
          },
        ]}
      />

      {/* Slim strip: 18% of the screen height */}
      <section className="relative flex h-[18svh] min-h-[140px] max-h-[220px] items-center overflow-hidden">
        <Image
          src="/case-study-media/neemans-poster.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-[50%_54%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />
        <div className={`${wide} relative`}>
          <h1 className="text-[32px] font-semibold leading-none tracking-[-0.045em] sm:text-[44px] lg:text-[52px]">
            See what we’ve created
          </h1>
          <p className="mt-3 text-base leading-snug text-neutral-200 sm:text-lg">
            Short films for products and brands, made with AI and animation.
          </p>
        </div>
      </section>

      <PortfolioFilms />

      <section className="bg-white py-16 text-neutral-950 md:py-[104px]">
        <div className={wide}>
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
            <h2 className="max-w-[720px] text-balance text-[36px] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-[46px] lg:text-[64px]">
              The story behind the film
            </h2>
            <Link
              href="/case-studies"
              className="inline-flex min-h-[52px] items-center rounded-full border border-neutral-950 px-6 text-base font-semibold transition-colors hover:bg-neutral-950 hover:text-white!"
            >
              All case studies
            </Link>
          </div>
          <div className="mt-14 grid gap-x-6 gap-y-10 md:grid-cols-3">
            {caseStudies.slice(0, 3).map((study) => (
              <Link key={study.slug} href={`/case-studies/${study.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-neutral-200">
                  <Image
                    src={study.cover}
                    alt={study.coverAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
                    style={{ objectPosition: study.coverPosition }}
                  />
                </div>
                <h3 className="mt-5 text-[26px] font-semibold leading-tight tracking-[-0.03em]">
                  {study.brand}
                </h3>
                <p className="mt-2 text-[17px] leading-relaxed text-neutral-600">
                  {study.headline}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-3 py-6 sm:px-5 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-10 rounded-[20px] bg-neutral-900 p-7 py-12 sm:rounded-[28px] sm:p-12 md:rounded-[32px] lg:p-[72px]">
          <div>
            <h2 className="max-w-[760px] text-balance text-[40px] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-[54px] lg:text-[72px]">
              Seen something you like?
            </h2>
            <p className="mt-6 max-w-[540px] text-lg leading-[1.65] text-neutral-300">
              Tell us which film it was and what you sell. We’ll reply with an
              idea and a quote.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/quote"
              className="inline-flex min-h-[54px] items-center rounded-full bg-white px-7 font-semibold text-black! transition-colors hover:bg-neutral-200"
            >
              Get a Free Quote
            </Link>
            <a
              href={`https://wa.me/${headOffice.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[54px] items-center rounded-full border border-white/50 px-7 font-semibold transition-colors hover:bg-white/10"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
