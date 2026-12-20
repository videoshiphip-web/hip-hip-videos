"use client";

const clients = [
  "/clients/Frame 2147211460.png",
  "/clients/Frame 2147211462.png",
  "/clients/Frame 2147211463.png",
  "/clients/Frame 2147211464.png",
  "/clients/Frame 2147211465.png",
  "/clients/Frame 2147211466.png",
  "/clients/Frame 2147211467.png",
  "/clients/Frame 2147211468.png",
  "/clients/Frame 2147211469.png",
  "/clients/Frame 2147211470.png",
  "/clients/Frame 2147211471.png",
  "/clients/Frame 2147211472.png",
  "/clients/Frame 2147211473.png",
  "/clients/Frame 2147211474.png",
  "/clients/Frame 2147211475.png",
  "/clients/Frame 2147211476.png",
  "/clients/Frame 2147211477.png",
  "/clients/Frame 2147211478.png",
  "/clients/Frame 2147211479.png",
  "/clients/Frame 2147211482.png",
  "/clients/Frame 2147211484.png",
  "/clients/Frame 2147211485.png",
  "/clients/Frame 2147211489.png",
  "/clients/Frame 2147211490.png",
  "/clients/Frame 2147211491.png",
  "/clients/Frame 2147211492.png",
  "/clients/Frame 2147211493.png",
  "/clients/Frame 2147211494.png",
];

export default function ClientsSection() {
  return (
    <section
      aria-labelledby="clients-heading"
      className="relative w-full overflow-hidden bg-white py-14 sm:py-16 md:py-20"
    >
      {/* HEADING */}
      <div className="mb-10 px-4 text-center sm:mb-12">
        <h2
          id="clients-heading"
          className="text-[26px] font-medium tracking-tight text-[#858585] sm:text-[34px] md:text-[42px]"
        >
          Companies we <span className="font-bold text-black">collaborate</span>{" "}
          with.
        </h2>
      </div>

      {/* LOGO SCROLLER */}
      <div className="group relative w-full overflow-hidden">
        {/* LEFT FADE */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-12 md:w-16" />

        {/* RIGHT FADE */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-12 md:w-16" />

        {/* ANIMATED TRACK */}
        <div className="clients-marquee flex w-max items-center">
          {/* ORIGINAL LOGOS */}
          <div className="flex shrink-0 items-center gap-8 px-5 sm:gap-10 sm:px-8 md:gap-14 md:px-10">
            {clients.map((logo, index) => (
              <div
                key={`logo-${index}`}
                className="flex h-28 w-40 shrink-0 items-center justify-center sm:h-32 sm:w-48 md:h-36 md:w-56"
              >
                <img
                  src={logo}
                  alt={`Partner company ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="h-auto max-h-24 w-auto max-w-[150px] object-contain sm:max-h-28 sm:max-w-[180px] md:max-h-32 md:max-w-[210px]"
                />
              </div>
            ))}
          </div>

          {/* DUPLICATE LOGOS - SAME SIZE */}
          <div
            aria-hidden="true"
            className="flex shrink-0 items-center gap-8 px-5 sm:gap-10 sm:px-8 md:gap-14 md:px-10"
          >
            {clients.map((logo, index) => (
              <div
                key={`duplicate-${index}`}
                className="flex h-28 w-40 shrink-0 items-center justify-center sm:h-32 sm:w-48 md:h-36 md:w-56"
              >
                <img
                  src={logo}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-auto max-h-24 w-auto max-w-[150px] object-contain sm:max-h-28 sm:max-w-[180px] md:max-h-32 md:max-w-[210px]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ANIMATION */}
      <style jsx>{`
        .clients-marquee {
          animation: clients-scroll 55s linear infinite;
          will-change: transform;
        }

        .group:hover .clients-marquee {
          animation-play-state: paused;
        }

        @keyframes clients-scroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (max-width: 640px) {
          .clients-marquee {
            animation-duration: 45s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .clients-marquee {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
