import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { breadcrumbs, SITE_URL, StructuredData } from "../../locations/parts";
import { caseStudies, getCaseStudy } from "../data";
import FilmPlayer from "../FilmPlayer";
import { lineButton, QuotePanel, wide } from "../parts";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  const url = `${SITE_URL}/case-studies/${study.slug}`;

  return {
    title: study.seoTitle,
    description: study.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      title: study.seoTitle,
      description: study.seoDescription,
      url,
      siteName: "HipHipVideos",
      type: "article",
      images: [`${SITE_URL}${study.cover}`],
    },
  };
}

const smallHeading =
  "text-[32px] font-semibold leading-[1.08] tracking-[-0.04em] lg:text-[48px]";

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const next =
    caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];
  const facts = [
    ["Brand", study.brand],
    ["Industry", study.industry],
    ["Service", study.service],
    ["Length", study.length],
  ];

  return (
    <div className="-mt-10 bg-neutral-950 pt-3 text-white">
      <StructuredData
        data={[
          breadcrumbs([
            ["Home", "/"],
            ["Case Studies", "/case-studies"],
            [study.brand, `/case-studies/${study.slug}`],
          ]),
        ]}
      />

      <section className={`${wide} pb-10 pt-8 md:pb-16 md:pt-14`}>
        <Link
          href="/case-studies"
          className="inline-flex min-h-[44px] items-center text-neutral-400! underline-offset-4 hover:underline"
        >
          All case studies
        </Link>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-16 gap-y-7 md:mt-12 lg:flex-nowrap">
          <h1 className="max-w-[860px] text-balance text-[42px] font-semibold leading-[1.02] tracking-[-0.05em] sm:text-[60px] lg:text-[84px]">
            {study.pageTitle}
          </h1>
          <p className="max-w-[400px] text-lg leading-[1.65] text-neutral-400 lg:w-[360px] lg:shrink-0">
            {study.intro}
          </p>
        </div>
      </section>

      <section aria-label="Watch the film" className="px-3 sm:px-5 md:px-6">
        <FilmPlayer
          film={study.film}
          poster={study.poster}
          alt={study.posterAlt}
          brand={study.brand}
        />
      </section>

      <section className={`${wide} pt-10 md:pt-14`}>
        <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-neutral-400">{label}</dt>
              <dd className="mt-1 text-lg font-semibold sm:text-xl">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        className={`${wide} grid gap-12 py-20 md:grid-cols-2 md:py-[120px] lg:gap-24`}
      >
        <div>
          <h2 className={smallHeading}>The goal</h2>
          <p className="mt-5 text-lg leading-[1.65] text-neutral-300">
            {study.goal}
          </p>
        </div>
        <div>
          <h2 className={smallHeading}>The idea</h2>
          <p className="mt-5 text-lg leading-[1.65] text-neutral-300">
            {study.idea}
          </p>
        </div>
      </section>

      <section className="bg-white py-20 text-neutral-950 md:py-28">
        <div className={wide}>
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
            <h2 className="text-balance text-[36px] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-[46px] lg:text-[64px]">
              The film, scene by scene
            </h2>
            <p className="max-w-[400px] text-lg leading-[1.6] text-neutral-600">
              These are frames from the finished video, in the order you see
              them.
            </p>
          </div>
          <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-y-12">
            {study.scenes.map((scene, index) => (
              <figure key={scene.time}>
                <div className="relative aspect-video overflow-hidden rounded-[20px] bg-neutral-200">
                  <Image
                    src={`/case-study-media/${study.slug}-${index + 1}.jpg`}
                    alt={scene.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-4 flex gap-4 text-lg leading-normal">
                  <span className="w-11 shrink-0 tabular-nums text-neutral-500">
                    {scene.time}
                  </span>
                  <span className="font-medium">{scene.text}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`${wide} grid gap-12 py-20 md:py-[120px] lg:grid-cols-2 lg:gap-16`}
      >
        <h2 className="text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[46px] lg:text-[60px]">
          How it was created
        </h2>
        <div className="divide-y divide-neutral-700">
          {study.created.map((point) => (
            <div key={point.title} className="py-8 first:pt-0 last:pb-0">
              <h3 className="text-2xl font-semibold tracking-tight">
                {point.title}
              </h3>
              <p className="mt-2.5 text-lg leading-[1.65] text-neutral-300">
                {point.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className={`${wide} pb-20 md:pb-[104px]`}>
        <Link
          href={`/case-studies/${next.slug}`}
          className="group grid items-center gap-10 md:grid-cols-2 lg:gap-16"
        >
          <div>
            <p className="text-[17px] text-neutral-400">
              Next case study: {next.brand}
            </p>
            <h2 className="mt-4 text-balance text-[32px] font-semibold leading-[1.06] tracking-[-0.04em] lg:text-[52px]">
              {next.headline}
            </h2>
            <span className={`mt-7 ${lineButton}`}>View case study</span>
          </div>
          <div className="relative aspect-video overflow-hidden rounded-[20px] bg-neutral-900 sm:rounded-[28px]">
            <Image
              src={next.cover}
              alt={next.coverAlt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Link>
      </section>

      <QuotePanel title="Want a film like this?" />
    </div>
  );
}
