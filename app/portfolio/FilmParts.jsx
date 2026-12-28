"use client";

import { useEffect, useRef } from "react";

/* Only a picture loads with the page. The YouTube player loads after
   someone presses play, so the page opens fast. */

export function PlayIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

// Place it inside a "relative" box, in a parent with the "group" class.
export function PlayButton() {
  return (
    <span className="absolute left-1/2 top-1/2 -ml-9 -mt-9 inline-flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white text-black transition-transform duration-200 motion-safe:group-hover:scale-110">
      <PlayIcon className="h-[30px] w-[30px]" />
    </span>
  );
}

export function FilmPicture({ film, className = "" }) {
  const base = `https://i.ytimg.com/vi/${film.id}`;

  return (
    // Plain <img> on purpose: YouTube already serves these pictures resized.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${base}/sddefault.jpg`}
      srcSet={`${base}/sddefault.jpg 640w, ${base}/maxresdefault.jpg 1280w`}
      sizes="(min-width: 1024px) 430px, (min-width: 640px) 50vw, 100vw"
      alt=""
      loading="lazy"
      decoding="async"
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );
}

export function FilmDialog({ film, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    if (!film) return;
    const element = dialog.current;
    if (!element.open) element.showModal();
    const before = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = before;
    };
  }, [film]);

  if (!film) return null;

  return (
    <dialog
      ref={dialog}
      aria-label={`${film.name} video`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto w-[min(1120px,calc(100vw-32px),calc((100dvh-190px)*16/9))] max-w-none overflow-visible bg-transparent p-0 text-white backdrop:bg-black/90"
    >
      <div className="flex items-center justify-between gap-5 pb-5">
        <h2 className="text-[22px] font-semibold tracking-[-0.03em] sm:text-[26px]">
          {film.name}
        </h2>
        <button
          type="button"
          onClick={() => dialog.current.close()}
          className="min-h-[48px] cursor-pointer rounded-full bg-white px-6 text-base! font-semibold! text-black transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Close
        </button>
      </div>
      <div className="aspect-video overflow-hidden rounded-[14px] bg-neutral-900 sm:rounded-[20px]">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&rel=0&playsinline=1`}
          title={`${film.name}, ${film.kind}`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="h-full w-full border-0"
        />
      </div>
      <p className="pt-5 text-[17px] text-neutral-300">{film.kind}</p>
    </dialog>
  );
}
