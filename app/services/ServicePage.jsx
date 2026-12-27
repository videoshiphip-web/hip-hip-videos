import Image from "next/image";
import Link from "next/link";
import {
  breadcrumbs,
  buttonBlack,
  buttonLine,
  ContactPanel,
  Faqs,
  faqSchema,
  heading,
  SITE_URL,
  StructuredData,
} from "../locations/parts";
import { CardDrawing } from "../industries/drawings";
import { getService } from "./data";
import { SceneDrawing, ServiceDrawing, StepDrawing } from "./drawings";

const wide = "mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10";

// These two share their drawing with the Industries page.
function Hero({ slug, className }) {
  const Drawing =
    slug === "apps-saas" || slug === "real-estate" ? CardDrawing : ServiceDrawing;

  return <Drawing slug={slug} className={className} />;
}

function Film({ film, large }) {
  return (
    <Link href={film.href ?? "/portfolio"} className="group block">
      <div
        className={`relative overflow-hidden rounded-[20px] bg-neutral-900 sm:rounded-3xl ${
          large ? "aspect-[3/2]" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={film.src}
          alt={film.alt}
          fill
          sizes={
            large
              ? "(min-width: 768px) 50vw, 100vw"
              : "(min-width: 768px) 33vw, 100vw"
          }
          className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
          style={{ objectPosition: film.position }}
        />
      </div>
      <h3 className="mt-4 text-[22px] font-semibold tracking-tight">
        {film.name}
      </h3>
      <p className="mt-1 text-[17px] text-neutral-400">{film.kind}</p>
    </Link>
  );
}

// Two or four films fill rows of two. A fifth makes a second row of three.
function Films({ title, films }) {
  const large = films.length === 5 ? films.slice(0, 2) : films;
  const small = films.slice(large.length);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className={heading}>{title}</h2>
        <Link
          href="/portfolio"
          className="inline-flex min-h-[52px] items-center rounded-full border border-neutral-500 px-6 font-semibold transition-colors hover:bg-white hover:text-black!"
        >
          See all our work
        </Link>
      </div>
      <div className="mt-10 grid gap-x-6 gap-y-10 md:mt-14 md:grid-cols-2">
        {large.map((film) => (
          <Film key={film.name} film={film} large />
        ))}
      </div>
      {small.length > 0 && (
        <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-3">
          {small.map((film) => (
            <Film key={film.name} film={film} />
          ))}
        </div>
      )}
    </>
  );
}

function Compare({ title, dark, light, link }) {
  const [linkText, linkHref] = link;

  return (
    <section className="px-3 pt-16 sm:px-5 md:px-6 md:pt-28">
      <div className="rounded-[20px] bg-neutral-100 p-6 py-12 sm:rounded-[28px] sm:p-12 md:rounded-[32px] lg:p-[72px]">
        <h2 className="text-[34px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[44px] lg:text-[56px]">
          {title}
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-12">
          {[dark, light].map(([name, items], index) => (
            <div
              key={name}
              className={`rounded-3xl p-7 lg:p-10 ${
                index === 0 ? "bg-neutral-950 text-white" : "bg-white"
              }`}
            >
              <h3 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] lg:text-[30px]">
                {name}
              </h3>
              <ul
                className={`mt-5 space-y-3.5 text-lg leading-[1.6] ${
                  index === 0 ? "text-neutral-300" : "text-neutral-700"
                }`}
              >
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {index === 1 && (
                <Link href={linkHref} className={`mt-7 ${buttonLine}`}>
                  {linkText}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TypeRow({ name, text, href }) {
  const row = "block border-t border-neutral-300 py-7";
  const content = (
    <>
      <h3 className="text-[24px] font-semibold tracking-[-0.03em] underline-offset-[6px] group-hover:underline sm:text-[26px]">
        {name}
      </h3>
      <p className="mt-2 text-[17px] leading-relaxed text-neutral-600">{text}</p>
    </>
  );

  return href ? (
    <Link href={href} className={`group ${row}`}>
      {content}
    </Link>
  ) : (
    <div className={row}>{content}</div>
  );
}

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
      ...(page.hero && { images: [`${SITE_URL}${page.hero.src}`] }),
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
        {page.hero ? (
          <div className="relative h-[360px] overflow-hidden rounded-[20px] bg-neutral-200 sm:h-[480px] sm:rounded-[28px] md:rounded-[32px] lg:h-[620px]">
            <Image
              src={page.hero.src}
              alt={page.hero.alt}
              fill
              preload
              sizes="100vw"
              className="object-cover object-bottom"
            />
          </div>
        ) : (
          <div
            className={`h-[300px] overflow-hidden rounded-[20px] sm:h-[480px] sm:rounded-[28px] md:rounded-[32px] lg:h-[620px] ${
              slug === "animation" ? "bg-[#1c1c1c]" : "bg-neutral-100"
            }`}
          >
            <Hero
              slug={slug}
              className="mx-auto h-full w-full max-w-[1180px] p-6 sm:p-12 lg:p-16"
            />
          </div>
        )}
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
          {page.films ? (
            <Films title={page.filmsTitle} films={page.films} />
          ) : (
            <>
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
            </>
          )}
        </div>
      </section>

      {page.strip && (
        <section className={`${wide} pt-16 md:pt-28`}>
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
            <h2 className={`max-w-[700px] ${heading}`}>{page.strip.title}</h2>
            <p className="max-w-[420px] text-lg leading-[1.65] text-neutral-600">
              {page.strip.text}
            </p>
          </div>
          <div className="mt-10 grid gap-x-5 gap-y-8 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
            {page.strip.items.map(([label, src, alt]) => (
              <div key={label}>
                <div className="relative aspect-video overflow-hidden rounded-[18px] bg-neutral-200">
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-3.5 text-[19px] font-semibold">{label}</h3>
              </div>
            ))}
          </div>
        </section>
      )}

      {page.compare && <Compare {...page.compare} />}

      <section
        className={`${wide} grid gap-10 py-16 md:py-28 lg:grid-cols-[1fr_1.3fr] lg:gap-20`}
      >
        <h2 className={`max-w-[500px] ${heading}`}>{page.typesTitle}</h2>
        <div className="border-b border-neutral-300">
          {page.types.map(([name, text, href]) => (
            <TypeRow key={name} name={name} text={text} href={href} />
          ))}

        </div>
      </section>

      {page.idea && (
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
      )}

      <Faqs title={page.faqTitle} items={faqs} />
      <ContactPanel title={page.cta} />
    </div>
  );
}
