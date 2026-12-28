"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { caseStudies } from "../case-studies/data";

export default function CaseStudies() {
  const [active, setActive] = useState(0);

  return (
    <section
      aria-labelledby="case-studies-heading"
      className="bg-neutral-950 text-white"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 py-14 sm:px-8 lg:px-10 lg:py-[78px]">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-7">
          <h2
            id="case-studies-heading"
            className="max-w-[1060px] text-balance text-[36px] font-semibold leading-[1.03] tracking-[-0.045em] sm:text-[46px] lg:text-[66px]"
          >
            See how our videos come together
          </h2>
          <Link
            href="/case-studies"
            className="inline-flex min-h-[52px] items-center rounded-full border border-neutral-500 px-6 font-semibold transition-colors hover:bg-white hover:text-black!"
          >
            All case studies
          </Link>
        </div>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div className="relative aspect-video overflow-hidden rounded-[20px] bg-neutral-900 sm:rounded-[28px]">
            {caseStudies.map((study, index) => (
              <Image
                key={study.slug}
                src={study.cover}
                alt={index === active ? study.coverAlt : ""}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className={`object-cover transition-opacity duration-500 ${
                  index === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>

          <div>
            {caseStudies.map((study, index) => {
              const open = index === active;

              return (
                <div key={study.slug} className="border-t border-neutral-700">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`case-${study.slug}`}
                      onClick={() => setActive(index)}
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse") setActive(index);
                      }}
                      className={`min-h-[76px] w-full cursor-pointer py-5 text-left text-[28px]! font-semibold! leading-tight! tracking-[-0.03em]! transition-colors focus-visible:outline-2 focus-visible:outline-white ${
                        open ? "text-white" : "text-neutral-400"
                      }`}
                    >
                      {study.brand}
                    </button>
                  </h3>
                  <div
                    id={`case-${study.slug}`}
                    hidden={!open}
                    className="pb-8"
                  >
                    <p className="max-w-[420px] text-lg leading-[1.6] text-neutral-300 lg:min-h-[87px]">
                      {study.summary}
                    </p>
                    <Link
                      href={`/case-studies/${study.slug}`}
                      aria-label={`View the ${study.brand} case study`}
                      className="mt-5 inline-flex min-h-[50px] items-center rounded-full bg-white px-6 font-semibold text-black! transition-colors hover:bg-neutral-300"
                    >
                      View case study
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
