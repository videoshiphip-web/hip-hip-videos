"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { tabs } from "../portfolio/data";
import { FilmDialog, FilmPicture, PlayIcon } from "../portfolio/FilmParts";

export default function IndustriesSection() {
  const [active, setActive] = useState(tabs[0]);
  const [playing, setPlaying] = useState(null);
  const films = active.films.slice(0, 9);

  return (
    <section
      aria-labelledby="portfolio-heading"
      className="w-full overflow-hidden bg-black text-white"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        {/* PORTFOLIO HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 w-full max-w-none"
        >
          {/* SECTION LABEL */}
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#CCFF00] sm:text-sm">
            Our Portfolio
          </p>

          {/* MAIN HEADING */}
          <h2
            id="portfolio-heading"
            className="w-full max-w-none text-[clamp(30px,4.2vw,60px)] font-semibold leading-[1.1] tracking-[-0.04em] text-white xl:whitespace-nowrap"
          >
            Product &amp; Business Video Creation
          </h2>

          {/* ACCENT LINE */}
          <div className="mt-5 h-[3px] w-16 rounded-full bg-[#CCFF00]" />

          {/* DESCRIPTION */}
       <p className="mt-6 w-full max-w-none text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
  Explore our creative work across product advertisements, brand films,
  business videos, animation and digital storytelling.
  <span className="block">
    We create impactful visuals that help brands capture attention and
    communicate their value.
  </span>
</p>
        </motion.div>

        {/* CATEGORY FILTER */}
        <div className="mb-10 w-full">
          <div
            className="flex flex-wrap gap-2 sm:gap-3"
            role="group"
            aria-label="Portfolio categories"
          >
            {tabs.map((tab) => {
              const on = tab.name === active.name;

              return (
                <button
                  key={tab.name}
                  type="button"
                  onClick={() => setActive(tab)}
                  aria-pressed={on}
                  className={`rounded-full border px-4 py-2.5 text-xs font-medium transition-all duration-300 sm:px-5 sm:py-3 sm:text-sm ${
                    on
                      ? "border-[#CCFF00] bg-[#CCFF00] text-black"
                      : "border-white/20 bg-transparent text-white/75 hover:border-white hover:text-white"
                  }`}
                >
                  {tab.name === "All" ? "Featured" : tab.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* PORTFOLIO GRID */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {films.map((film) => (
              <motion.article
                key={film.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a] transition-colors duration-300 hover:border-white/25"
              >
                <button
                  type="button"
                  onClick={() => setPlaying(film)}
                  className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
                >
                  <span className="relative block aspect-video overflow-hidden bg-[#111]">
                    <FilmPicture
                      film={film}
                      className="transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-4 right-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-black/70 text-white transition-colors group-hover:bg-[#CCFF00] group-hover:text-black">
                      <PlayIcon />
                    </span>
                  </span>
                  <span className="block px-4 pb-5 pt-4 sm:px-5 sm:pb-6">
                    <span className="sr-only">Play video: </span>
                    <span className="block text-lg font-semibold tracking-tight text-white sm:text-xl">
                      {film.name}
                    </span>
                    <span className="mt-2 block text-sm font-normal leading-6 text-white/60">
                      {film.kind}
                    </span>
                  </span>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <div className="mt-12 flex justify-center sm:mt-16">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:border-[#CCFF00] hover:bg-[#CCFF00] hover:text-black sm:px-8"
          >
            Explore Full Portfolio
            <span>→</span>
          </Link>
        </div>
      </div>
      <FilmDialog film={playing} onClose={() => setPlaying(null)} />
    </section>
  );
}
