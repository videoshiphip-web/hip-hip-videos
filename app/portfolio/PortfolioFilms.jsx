"use client";

import Link from "next/link";
import { useState } from "react";
import { wide, lineButton } from "../case-studies/parts";
import { featuredFilm, tabs } from "./data";
import { FilmDialog, FilmPicture, PlayIcon } from "./FilmParts";

const FIRST_FILMS = 9;
const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default function PortfolioFilms() {
  const [active, setActive] = useState(tabs[0]);
  const [showAll, setShowAll] = useState(false);
  const [playing, setPlaying] = useState(null);

  const films = showAll ? active.films : active.films.slice(0, FIRST_FILMS);

  return (
    <>
      <section aria-label="Featured video" className="px-3 sm:px-5 md:px-6">
        <button
          type="button"
          onClick={() => setPlaying(featuredFilm)}
          className={`group relative block aspect-video max-h-[780px] w-full cursor-pointer overflow-hidden rounded-[20px] bg-neutral-900 sm:rounded-[28px] md:rounded-[32px] ${focus}`}
        >
          <FilmPicture film={featuredFilm} first />
          <span className="absolute bottom-4 left-4 inline-flex min-h-[48px] items-center gap-3 rounded-full bg-white px-5 text-base font-semibold text-black transition-colors group-hover:bg-neutral-200 sm:bottom-8 sm:left-8 sm:min-h-[60px] sm:px-7 sm:text-[17px]">
            <PlayIcon />
            Play the {featuredFilm.name} concept film
          </span>
        </button>
      </section>

      <section aria-label="All videos" className={`${wide} py-16 md:pb-[120px] md:pt-24`}>
        <div role="group" aria-label="Video categories" className="flex flex-wrap gap-2.5">
          {tabs.map((tab) => {
            const on = tab.name === active.name;
            return (
              <button
                key={tab.name}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setActive(tab);
                  setShowAll(false);
                }}
                className={`min-h-[48px] cursor-pointer rounded-full border px-5 text-base! font-medium! transition-colors ${focus} ${
                  on
                    ? "border-white bg-white text-black"
                    : "border-neutral-600 text-white hover:border-white"
                }`}
              >
                {tab.name}
              </button>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
          <h2
            aria-live="polite"
            className="max-w-[780px] text-balance text-[30px] font-semibold leading-[1.1] tracking-[-0.04em] lg:text-[46px]"
          >
            {active.heading}
          </h2>
          <Link
            href={active.href}
            className={`${lineButton} hover:bg-white hover:text-black!`}
          >
            {active.link}
          </Link>
        </div>

        <ul className="mt-12 grid gap-x-6 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
          {films.map((film) => (
            <li key={film.id}>
              <button
                type="button"
                onClick={() => setPlaying(film)}
                className={`group block w-full cursor-pointer rounded-[22px] text-left ${focus}`}
              >
                <span className="relative block aspect-video overflow-hidden rounded-[22px] bg-neutral-900">
                  <FilmPicture
                    film={film}
                    className="transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-4 right-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-black/70 text-white transition-colors group-hover:bg-white group-hover:text-black">
                    <PlayIcon />
                  </span>
                </span>
                <span className="sr-only">Play video: </span>
                <span className="mt-4 block text-[22px] font-semibold tracking-[-0.02em]">
                  {film.name}
                </span>
                <span className="mt-1 block text-[17px] font-normal leading-normal text-neutral-400">
                  {film.kind}
                </span>
              </button>
            </li>
          ))}
        </ul>

        {films.length < active.films.length && (
          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className={`min-h-[54px] cursor-pointer rounded-full border border-neutral-500 px-7 text-base! font-semibold! transition-colors hover:bg-white hover:text-black ${focus}`}
            >
              Show all videos
            </button>
          </div>
        )}
      </section>

      <FilmDialog film={playing} onClose={() => setPlaying(null)} />
    </>
  );
}
