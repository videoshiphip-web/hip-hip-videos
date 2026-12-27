import Image from "next/image";
import Link from "next/link";
import { headOffice, phoneLink } from "./data";

/* =========================================
   Building blocks shared by the location pages
========================================= */

export const SITE_URL = "https://www.hiphipvideos.com";

export const container = "mx-auto w-full max-w-[1344px] px-6 py-16 md:py-24";
export const heading =
  "text-balance text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[46px] lg:text-[60px]";
// The "!" is needed because globals.css sets a colour on every link.
export const buttonBlack =
  "inline-flex min-h-[54px] items-center rounded-full bg-neutral-950 px-7 text-base font-semibold text-white! transition-colors hover:bg-neutral-700";
export const buttonLine =
  "inline-flex min-h-[54px] items-center rounded-full border border-neutral-950 px-7 text-base font-semibold transition-colors hover:bg-black/5";

export function StructuredData({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function breadcrumbs(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}

export function faqSchema(faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

const videoTypes = {
  saas: {
    name: "Apps & SaaS videos",
    href: "/services/saas-video-production",
    art: (
      <>
        <rect width="330" height="170" rx="14" fill="var(--a)" />
        <rect x="20" y="22" width="70" height="126" rx="8" fill="var(--c)" />
        <rect x="108" y="22" width="202" height="58" rx="8" fill="var(--b)" />
        <rect x="108" y="92" width="95" height="56" rx="8" fill="#a3a3a3" />
        <rect x="215" y="92" width="95" height="56" rx="8" fill="var(--c)" />
        <rect x="366" width="92" height="170" rx="18" fill="#a3a3a3" />
        <rect x="376" y="14" width="72" height="142" rx="8" fill="var(--a)" />
        <rect x="386" y="28" width="52" height="44" rx="6" fill="var(--b)" />
        <path d="M391 90H433M391 108H415" stroke="var(--c)" strokeWidth="10" strokeLinecap="round" />
      </>
    ),
  },
  ads: {
    name: "Product ads",
    href: "/services/commercial-video-production",
    art: (
      <>
        <ellipse cx="240" cy="148" rx="120" ry="16" fill="var(--c)" />
        <rect x="206" y="42" width="68" height="106" rx="12" fill="var(--a)" />
        <rect x="222" y="18" width="36" height="28" rx="6" fill="#a3a3a3" />
        <rect x="206" y="80" width="68" height="34" fill="#8a8a8a" />
        <rect x="24" y="30" width="60" height="106" rx="8" fill="none" stroke="#8a8a8a" strokeWidth="2" />
        <rect x="376" y="50" width="84" height="66" rx="8" fill="none" stroke="#8a8a8a" strokeWidth="2" />
        <path d="M100 83H186M294 83H360" stroke="#8a8a8a" strokeWidth="2" strokeDasharray="4 7" />
      </>
    ),
  },
  demo: {
    name: "Product demo videos",
    href: "/services/product-video-production",
    art: (
      <>
        <path d="M40 60V120L90 146V86Z" fill="#666" />
        <path d="M90 86L140 60V120L90 146Z" fill="#8a8a8a" />
        <path d="M40 60L90 34L140 60L90 86Z" fill="#a3a3a3" />
        <path d="M168 90H214M202 78L214 90L202 102" fill="none" stroke="#8a8a8a" strokeWidth="2" />
        <path d="M250 84V134L300 160V110Z" fill="#666" />
        <path d="M300 110L350 84V134L300 160Z" fill="#8a8a8a" />
        <path d="M250 50L300 24L350 50L300 76Z" fill="var(--a)" />
        <path d="M300 80V106" stroke="#a3a3a3" strokeWidth="2" strokeDasharray="4 6" />
        <path d="M368 50H452M368 122H430" stroke="#a3a3a3" strokeWidth="2" />
      </>
    ),
  },
  pitch: {
    name: "Pitch videos",
    href: "/services/pitch-videos",
    art: (
      <>
        <rect x="70" y="4" width="340" height="150" rx="14" fill="var(--a)" />
        <path d="M100 124C170 120 200 96 250 88S340 60 378 34" fill="none" stroke="var(--b)" strokeWidth="4" />
        <circle cx="100" cy="124" r="7" fill="#a3a3a3" />
        <circle cx="250" cy="88" r="7" fill="#a3a3a3" />
        <circle cx="378" cy="34" r="10" fill="var(--b)" />
        <path d="M20 168H460" stroke="#a3a3a3" strokeWidth="2" />
      </>
    ),
  },
  realEstate: {
    name: "Real estate videos",
    href: "/services/real-estate-video-production",
    art: (
      <>
        <rect x="70" y="72" width="80" height="94" rx="4" fill="#8a8a8a" />
        <rect x="166" y="14" width="74" height="152" rx="4" fill="var(--a)" />
        <rect x="256" y="46" width="64" height="120" rx="4" fill="#a3a3a3" />
        <path d="M182 36H224M182 60H224M182 84H224M182 108H224M182 132H224" stroke="var(--b)" strokeWidth="6" />
        <rect x="336" y="26" width="74" height="140" rx="4" fill="none" stroke="#8a8a8a" strokeWidth="2" strokeDasharray="5 6" />
        <path d="M20 168H460" stroke="#a3a3a3" strokeWidth="2" />
      </>
    ),
  },
  explainer: {
    name: "Business explainers",
    href: "/services/explainer-videos",
    art: (
      <>
        <path d="M110 85H190M290 85H370" stroke="#8a8a8a" strokeWidth="2" strokeDasharray="4 7" />
        <circle cx="70" cy="85" r="40" fill="#8a8a8a" />
        <rect x="190" y="35" width="100" height="100" rx="16" fill="var(--a)" />
        <path d="M228 65V105L260 85Z" fill="var(--b)" />
        <path d="M410 40L455 125H365Z" fill="#a3a3a3" />
      </>
    ),
  },
  franchise: {
    name: "Franchise videos",
    href: "/services/franchise-videos",
    art: (
      <>
        <path d="M240 78V104H80V122M240 104V122M240 104H400V122" fill="none" stroke="#8a8a8a" strokeWidth="2" />
        <rect x="195" y="6" width="90" height="72" rx="10" fill="var(--a)" />
        <path d="M195 30H285" stroke="var(--b)" strokeWidth="6" />
        <rect x="45" y="122" width="70" height="46" rx="8" fill="#a3a3a3" />
        <rect x="205" y="122" width="70" height="46" rx="8" fill="#8a8a8a" />
        <rect x="365" y="122" width="70" height="46" rx="8" fill="#a3a3a3" />
      </>
    ),
  },
};

export function VideoCards({ videos }) {
  return (
    <div className="mt-12 grid gap-5 md:grid-cols-2">
      {videos.map((video, index) => {
        const type = videoTypes[video.type];
        const dark = index === 1 || index === 2;

        return (
          <Link
            key={video.type}
            href={type.href}
            className={`flex flex-col justify-between gap-9 rounded-[28px] p-7 transition-colors sm:p-9 ${
              dark
                ? "bg-neutral-950 text-white! hover:bg-neutral-800"
                : "bg-neutral-100 hover:bg-neutral-200"
            }`}
          >
            <svg
              viewBox="0 0 480 170"
              aria-hidden="true"
              className="w-full"
              style={
                dark
                  ? { "--a": "#fff", "--b": "#0a0a0a", "--c": "#404040" }
                  : { "--a": "#fff", "--b": "#0a0a0a", "--c": "#d9d9d9" }
              }
            >
              {type.art}
            </svg>
            <div>
              <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.03em]">
                {type.name}
              </h3>
              <p
                className={`mt-2 text-[17px] leading-relaxed ${
                  dark ? "text-neutral-400" : "text-neutral-600"
                }`}
              >
                {video.text}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function SelectedWork({ items }) {
  return (
    <section className="px-3 sm:px-5 md:px-6">
      <div className="rounded-[20px] bg-neutral-100 px-5 py-10 sm:rounded-[28px] sm:p-10 md:rounded-[32px] lg:p-[72px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className={heading}>Selected work</h2>
          <Link href="/portfolio" className={buttonLine}>
            View Full Portfolio
          </Link>
        </div>
        <div className="mt-12 grid gap-x-5 gap-y-8 md:grid-cols-2">
          {items.map((item) => (
            <Link key={item.image} href="/portfolio" className="group">
              <div className="relative aspect-video overflow-hidden rounded-[20px] bg-neutral-300">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-3.5 text-xl font-semibold tracking-tight">
                {item.name}
              </h3>
              <p className="text-neutral-600">{item.kind}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faqs({ title, items }) {
  return (
    <section
      className={`${container} grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20`}
    >
      <h2 className={heading}>{title}</h2>
      <div className="border-b border-neutral-300">
        {items.map((faq, index) => (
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
    </section>
  );
}

export function ContactPanel({ title, local }) {
  const rows = [
    local && { label: local.label, value: local.phone, href: phoneLink(local.phone) },
    {
      label: "Creative team, Hyderabad",
      value: headOffice.phone,
      href: phoneLink(headOffice.phone),
    },
    {
      label: "Email",
      value: headOffice.email,
      href: `mailto:${headOffice.email}`,
    },
  ].filter(Boolean);

  return (
    <section className="px-3 pb-6 sm:px-5 md:px-6">
      <div className="grid gap-12 rounded-[20px] bg-neutral-950 p-7 py-12 text-white sm:rounded-[28px] sm:p-12 md:rounded-[32px] lg:grid-cols-[minmax(0,1fr)_400px] lg:items-end lg:gap-16 lg:p-[72px]">
        <div>
          <h2 className="max-w-[720px] text-balance text-[40px] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-[54px] lg:text-[72px]">
            {title}
          </h2>
          <p className="mt-7 max-w-[520px] text-lg leading-[1.65] text-neutral-300">
            Share your product, goal and deadline. We’ll reply with a creative
            approach and a quote.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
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
        <dl>
          {rows.map((row) => (
            <div key={row.label} className="border-t border-neutral-700 py-5">
              <dt className="text-[15px] text-neutral-400">{row.label}</dt>
              <dd className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
                {row.href ? <a href={row.href}>{row.value}</a> : row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
