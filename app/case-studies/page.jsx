import Image from "next/image";
import Link from "next/link";
import { breadcrumbs, SITE_URL, StructuredData } from "../locations/parts";
import { caseStudies } from "./data";
import { lineButton, QuotePanel, wide } from "./parts";

const title = "Video Case Studies: AI Product Ads and Demos";
const description =
  "See how HipHipVideos creates product ads and demo videos with AI and animation, without a shoot. Watch the films and see each one scene by scene.";

export const metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/case-studies` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/case-studies`,
    siteName: "HipHipVideos",
    type: "website",
    images: [`${SITE_URL}${caseStudies[0].cover}`],
  },
};

export default function CaseStudiesPage() {
  const [first, ...others] = caseStudies;

  return (
    <div className="-mt-10 bg-neutral-950 pt-3 text-white">
      <StructuredData
        data={[
          breadcrumbs([
            ["Home", "/"],
            ["Case Studies", "/case-studies"],
          ]),
          {
            "@type": "ItemList",
            name: "HipHipVideos case studies",
            itemListElement: caseStudies.map((study, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: study.seoTitle,
              url: `${SITE_URL}/case-studies/${study.slug}`,
            })),
          },
        ]}
      />

      <section
        className={`${wide} flex flex-wrap items-end justify-between gap-x-16 gap-y-7 pb-12 pt-16 md:pb-[72px] md:pt-[104px]`}
      >
        <h1 className="text-balance text-[46px] font-semibold leading-none tracking-[-0.05em] sm:text-[64px] lg:text-[92px]">
          Video case studies
        </h1>
        <p className="max-w-[430px] text-lg leading-[1.65] text-neutral-400">
          See the idea, the scenes and the finished film. Every video here was
          created on screen with AI and animation, without a shoot.
        </p>
      </section>

      <section aria-label="Case studies" className={`${wide} grid gap-20 lg:gap-[104px]`}>
        <Link href={`/case-studies/${first.slug}`} className="group block">
          <div className="relative aspect-video overflow-hidden rounded-[20px] bg-neutral-900 sm:rounded-[28px]">
            <Image
              src={first.cover}
              alt={first.coverAlt}
              fill
              preload
              sizes="(min-width: 1360px) 1280px, 100vw"
              className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
            />
          </div>
          <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[17px] text-neutral-400">
                {first.brand}, {first.kind.toLowerCase()}
              </p>
              <h2 className="mt-3 max-w-[760px] text-balance text-[34px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[46px] lg:text-[60px]">
                {first.headline}
              </h2>
            </div>
            <span className={lineButton}>View case study</span>
          </div>
        </Link>

        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {others.map((study) => (
            <Link
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              className="group block"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-neutral-900 sm:rounded-[28px]">
                <Image
                  src={study.cover}
                  alt={study.coverAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
                  style={{ objectPosition: study.coverPosition }}
                />
              </div>
              <p className="mt-7 text-[17px] text-neutral-400">
                {study.brand}, {study.kind.toLowerCase()}
              </p>
              <h2 className="mt-3 text-balance text-[30px] font-semibold leading-[1.1] tracking-[-0.035em] lg:text-[42px]">
                {study.headline}
              </h2>
              <span className={`mt-6 ${lineButton}`}>View case study</span>
            </Link>
          ))}
        </div>
      </section>

      <section
        className={`${wide} grid gap-8 py-20 md:py-32 lg:grid-cols-2 lg:gap-16`}
      >
        <h2 className="max-w-[560px] text-balance text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[46px] lg:text-[56px]">
          What a shoot would have needed
        </h2>
        <div className="space-y-6 text-lg leading-[1.65] text-neutral-300 sm:text-xl sm:leading-[1.6]">
          <p>
            A living room, a city street, an office, a railway station and a
            hilltop at sunset. The Neeman’s film visits them all in 25 seconds.
          </p>
          <p>
            Filming that means locations, permits, actors and travel. Creating
            it on screen can take up to 90% less budget and as little as 10% of
            the time.
          </p>
        </div>
      </section>

      <QuotePanel title="Your product could be next" />
    </div>
  );
}
