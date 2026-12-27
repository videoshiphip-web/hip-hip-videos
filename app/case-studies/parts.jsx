import Link from "next/link";
import { headOffice } from "../locations/data";

/* =========================================
   Building blocks shared by the case study pages
========================================= */

export const wide = "mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10";

// The "!" is needed because globals.css sets a colour on every link.
export const lineButton =
  "inline-flex min-h-[52px] items-center rounded-full border border-neutral-500 px-6 text-base font-semibold transition-colors group-hover:bg-white group-hover:text-black";

export function QuotePanel({ title }) {
  return (
    <section className="px-3 pb-6 sm:px-5 md:px-6">
      <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-10 rounded-[20px] bg-white p-7 py-12 text-neutral-950 sm:rounded-[28px] sm:p-12 md:rounded-[32px] lg:p-[72px]">
        <div>
          <h2 className="max-w-[720px] text-balance text-[40px] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-[54px] lg:text-[72px]">
            {title}
          </h2>
          <p className="mt-6 max-w-[520px] text-lg leading-[1.65] text-neutral-600">
            Send us your product and your deadline. We’ll reply with an idea
            and a quote.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/quote"
            className="inline-flex min-h-[54px] items-center rounded-full bg-neutral-950 px-7 font-semibold text-white! transition-colors hover:bg-neutral-700"
          >
            Get a Free Quote
          </Link>
          <a
            href={`https://wa.me/${headOffice.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[54px] items-center rounded-full border border-neutral-950 px-7 font-semibold transition-colors hover:bg-black/5"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
