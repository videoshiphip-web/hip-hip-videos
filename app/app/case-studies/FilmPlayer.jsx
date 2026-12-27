"use client";

import Image from "next/image";
import { useState } from "react";

// The film only downloads after someone presses Play, so the page opens fast.
export default function FilmPlayer({ film, poster, alt, brand }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative mx-auto aspect-video max-h-[820px] w-full overflow-hidden rounded-[20px] bg-black sm:rounded-[28px] md:rounded-[32px]">
      {playing ? (
        <video
          src={film}
          poster={poster}
          controls
          autoPlay
          playsInline
          aria-label={`${brand} film`}
          className="h-full w-full object-contain"
        />
      ) : (
        <>
          <Image
            src={poster}
            alt={alt}
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="absolute bottom-4 left-4 inline-flex min-h-[48px] cursor-pointer items-center gap-3 rounded-full bg-white px-5 text-base! font-semibold! text-black transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:bottom-8 sm:left-8 sm:min-h-[60px] sm:px-7 sm:text-[17px]!"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
              <path d="M7 4.5v15l12-7.5z" />
            </svg>
            Play the film
          </button>
        </>
      )}
    </div>
  );
}
