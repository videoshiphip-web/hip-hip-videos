import Link from "next/link";
import {
  breadcrumbs,
  buttonBlack,
  ContactPanel,
  Faqs,
  faqSchema,
  heading,
  SITE_URL,
  StructuredData,
} from "../locations/parts";
import { CardDrawing } from "../industries/drawings";
import { getService } from "./data";
import { SceneDrawing, StepDrawing } from "./drawings";

const wide = "mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10";

export function serviceMetadata(slug) {
  const page = getService(slug);
  const url = `${SITE_URL}${page.path}`;

  return {
    title: page.seoTitle,
    description: page.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      title: page.seoTitle,
      description: page.seoDescription,
      url,
      siteName: "HipHipVideos",
      type: "website",
    },
  };
}

export default function ServicePage({ slug }) {
  const page = getService(slug);
  const faqs = page.faqs.map(([question, answer]) => ({ question, answer }));

  return (
    <div className="bg-white text-neutral-950">
      <StructuredData
        data={[
          breadcrumbs([
            ["Home", "/"],
            ["Services", "/services"],
            [page.name, page.path],
          ]),
          {
            "@type": "Service",
            name: page.name,
            description: page.seoDescription,
            url: `${SITE_URL}${page.path}`,
            provider: {
              "@type": "Organization",
              name: "HipHipVideos",
              url: SITE_URL,
            },
          },
          faqSchema(faqs),
        ]}
      />

      <section className={`${wide} pb-10 pt-2 md:pb-14 md:pt-6`}>
        <Link
          href="/services"
          className="inline-flex min-h-[44px] items-center text-neutral-600! underline-offset-4 hover:underline"
        >
          All services
        </Link>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-16 gap-y-8 md:mt-10 lg:flex-nowrap">
          <h1 className="max-w-[860px] text-balance text-[42px] font-semibold leading-[1.02] tracking-[-0.05em] sm:text-[60px] lg:text-[74px]">
            {page.title}
          </h1>
          <div className="max-w-[420px] lg:w-[400px] lg:shrink-0">
            <p className="text-lg leading-[1.65] text-neutral-600">
              {page.intro}
            </p>
            <Link href="/quote" className={`mt-6 ${buttonBlack}`}>
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>

      <section className="px-3 sm:px-5 md:px-6">
        <div className="h-[300px] overflow-hidden rounded-[20px] bg-neutral-100 sm:h-[480px] sm:rounded-[28px] md:rounded-[32px] lg:h-[620px]">
          <CardDrawing
            slug={slug}
            className="mx-auto h-full w-full max-w-[1180px] p-6 sm:p-12 lg:p-16"
          />
        </div>
      </section>

      <section className={`${wide} py-16 md:py-28`}>
        <h2 className={`max-w-[820px] ${heading}`}>{page.hardTitle}</h2>
        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-3">
          {page.hard.map(([title, text]) => (
            <div key={title} className="border-t-2 border-neutral-950 pt-6">
              <h3 className="text-balance text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] lg:text-[28px]">
                {title}
              </h3>
              <p className="mt-3.5 text-[17px] leading-[1.65] text-neutral-600">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-neutral-950 py-16 text-white md:py-[104px]">
        <div className={wide}>
          <h2 className={heading}>{page.showTitle}</h2>
          <div className="mt-10 grid gap-x-6 gap-y-12 md:mt-14 md:grid-cols-3">
            {page.show.map(([title, text], index) => (
              <div key={title}>
                <SceneDrawing slug={slug} index={index} />
                <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em]">
                  {title}
                </h3>
                <p className="mt-2.5 text-[17px] leading-[1.65] text-neutral-300">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`${wide} grid gap-10 py-16 md:py-28 lg:grid-cols-[1fr_1.3fr] lg:gap-20`}
      >
        <h2 className={`max-w-[500px] ${heading}`}>{page.typesTitle}</h2>
        <div className="border-b border-neutral-300">
          {page.types.map(([name, text, href]) => (
            <Link
              key={name}
              href={href}
              className="group block border-t border-neutral-300 py-7"
            >
              <h3 className="text-[24px] font-semibold tracking-[-0.03em] underline-offset-[6px] group-hover:underline sm:text-[26px]">
                {name}
              </h3>
              <p className="mt-2 text-[17px] leading-relaxed text-neutral-600">
                {text}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-3 sm:px-5 md:px-6">
        <div className="rounded-[20px] bg-neutral-100 p-6 py-12 sm:rounded-[28px] sm:p-12 md:rounded-[32px] lg:p-[72px]">
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
            <h2 className="max-w-[680px] text-balance text-[34px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[44px] lg:text-[56px]">
              {page.ideaTitle}
            </h2>
            <p className="max-w-[400px] text-lg leading-[1.65] text-neutral-700">
              {page.ideaText}
            </p>
          </div>
          <ol className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 lg:mt-12 lg:grid-cols-4">
            {page.idea.map((step, index) => (
              <li key={step}>
                <StepDrawing slug={slug} index={index} />
                <p className="mt-3.5 text-[17px] font-semibold leading-snug sm:text-[19px]">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faqs title={page.faqTitle} items={faqs} />
      <ContactPanel title={page.cta} />
    </div>
  );
}
