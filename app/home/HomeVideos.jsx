"use client";

import Link from "next/link";
import { useState } from "react";
import { tabs } from "../portfolio/data";
import { FilmDialog, FilmPicture, PlayButton } from "../portfolio/FilmParts";

// The videos and tabs come from app/portfolio/data.js, so change them there.
export default function HomeVideos() {
  const [active, setActive] = useState(tabs[0]);
  const [playing, setPlaying] = useState(null);

  return (
    <>
      <div
        role="group"
        aria-label="Video categories"
        className="-mx-5 mt-9 flex gap-2.5 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {tabs.map((tab) => {
          const on = tab.name === active.name;
          return (
            <button
              key={tab.name}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(tab)}
              className={`min-h-[48px] shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-5 text-base! font-medium! transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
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

      <ul
        key={active.name}
        className="-mx-5 mt-9 flex gap-4 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 sm:overflow-visible sm:px-0 lg:grid-cols-3"
      >
        {active.films.slice(0, 6).map((film) => (
          <li key={film.id} className="relative w-[80%] shrink-0 sm:w-auto">
            <button
              type="button"
              onClick={() => setPlaying(film)}
              className="group block w-full cursor-pointer rounded-[22px] text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
            >
              <span className="relative block aspect-video overflow-hidden rounded-[22px] bg-neutral-900">
                <FilmPicture
                  film={film}
                  className="transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
                />
                <PlayButton />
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

      {active !== tabs[0] && (
        <p className="mt-9">
          <Link
            href={active.href}
            className="inline-flex min-h-[44px] items-center text-[17px] font-semibold underline! underline-offset-[6px]"
          >
            {active.link}
          </Link>
        </p>
      )}

      <FilmDialog film={playing} onClose={() => setPlaying(null)} />
    </>
  );
}
