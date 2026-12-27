"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const words = [
    "Explainer Videos",
    "3D Product Animations",
    "AI Video Ads",
    "Motion Graphics",
    "SaaS Videos",
    "Product Advertisements",
    "CGI Product Visuals",
    "Brand Storytelling",
  ];

  const videos = [
    "/videos/borosil.mp4",
    "/videos/BlueStone.mp4",
    "/videos/Hidesign.mp4",
    "/videos/Fab India.mp4",
  ];

  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [videoIndex, setVideoIndex] = useState(0);

  // TYPEWRITER EFFECT
  useEffect(() => {
    const currentWord = words[wordIndex];
    let timeout;

    if (!isDeleting && displayText === currentWord) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1800);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setDisplayText(
            isDeleting
              ? currentWord.substring(0, displayText.length - 1)
              : currentWord.substring(0, displayText.length + 1),
          );
        },
        isDeleting ? 45 : 90,
      );
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, wordIndex]);

  // AUTO VIDEO ROTATION
  useEffect(() => {
    const interval = setInterval(() => {
      setVideoIndex((prev) => (prev + 1) % videos.length);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative w-full bg-white px-3 pt-1 sm:px-5 sm:pt-1 md:px-6"
    >
      {/* HERO CONTAINER */}
      <div className="relative isolate flex h-[85svh] min-h-[620px] max-h-[900px] w-full items-end overflow-hidden rounded-[20px] bg-black sm:rounded-[28px] md:rounded-[32px]">
        {/* BACKGROUND VIDEO */}
        <motion.video
          key={videos[videoIndex]}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            opacity: { duration: 1 },
            scale: { duration: 6, ease: "easeOut" },
          }}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={videos[videoIndex]} type="video/mp4" />
          Your browser does not support the video tag.
        </motion.video>

        {/* CINEMATIC GRADIENT */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10"
        />

        {/* VIGNETTE */}
        <div aria-hidden="true" className="absolute inset-0 bg-black/10" />

        {/* HERO CONTENT */}
        <div className="relative z-10 w-full px-5 pb-20 pt-16 sm:px-9 sm:pb-24 md:px-14 lg:px-20 xl:px-24">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex max-w-[1200px] flex-col items-start gap-5 sm:gap-6"
          >
            {/* MAIN SEO HEADLINE - ONLY ONE H1 */}
            <h1
              id="hero-heading"
              className="max-w-[1150px] text-[40px] font-semibold leading-[1.05] tracking-[-0.045em] text-white sm:text-[46px] md:text-[58px] lg:text-[68px] xl:text-[82px]"
            >
              Animated, 3D &amp; AI Videos for Brands and SaaS
            </h1>

            {/* ANIMATED SUPPORTING TEXT */}
            <p
              className="max-w-[1100px] min-h-[1.5em] text-[21px] font-medium leading-tight tracking-tight text-white sm:text-[27px] md:text-[34px] lg:text-[40px]"
              aria-live="off"
            >
              Creating Stunning{" "}
              <span className="text-white">
                {displayText}
                <span
                  className="ml-1 inline-block animate-pulse font-light"
                  aria-hidden="true"
                >
                  |
                </span>
              </span>
            </p>

            {/* CLIENT APPROVED SUBHEADING */}
            <p className="max-w-[900px] text-[16px] leading-7 text-white/90 sm:text-[18px] sm:leading-8 md:text-[20px]">
              Explainer videos, CGI product animations and AI video ads, for
              clients in India, the US, UK and the Gulf.
            </p>

            {/* DESCRIPTION */}
            <p className="max-w-[760px] text-[14px] leading-7 text-white/80 sm:text-[16px] sm:leading-8 md:text-[17px]">
              We create engaging product videos, SaaS explainers, motion
              graphics and AI-powered visuals for D2C brands, startups and
              growing businesses. Fully remote production with fast turnaround.
            </p>

            {/* CTA BUTTONS */}
            <div className="mt-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              {/* PRIMARY CTA */}
              <motion.a
                href="/quote"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white bg-white px-7 py-4 text-[14px] font-semibold shadow-xl transition-all duration-300 hover:bg-neutral-200 sm:px-9 sm:py-[18px] sm:text-[16px]"
                style={{
                  color: "#000",
                  WebkitTextFillColor: "#000",
                }}
              >
                <span>Get a Free Quote</span>
                <span className="text-lg" aria-hidden="true">
                  →
                </span>
              </motion.a>

              {/* SECONDARY CTA */}
              <motion.a
                href="/portfolio"
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.97 }}
                className="relative z-20 inline-flex items-center gap-2 text-[14px] font-semibold text-white sm:text-[16px]"
                style={{
                  color: "#ffffff",
                  WebkitTextFillColor: "#ffffff",
                }}
              >
                <span>Explore Our Video Creations</span>

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </motion.a>
            </div>

            {/* CONTACT INFORMATION */}
            <div className="mt-3 flex flex-col gap-2 text-[12px] text-white/70 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:text-[14px]">
              <span>Video Creation for Brands &amp; Businesses</span>

              <span className="hidden text-white/35 sm:inline">•</span>

              <a
                href="tel:+916301022795"
                className="transition-colors hover:text-white"
                aria-label="Call Hip Hip Videos"
              >
                +91 63010 22795
              </a>

              <span className="hidden text-white/35 sm:inline">•</span>

              <a
                href="mailto:info@hiphipvideos.com"
                className="transition-colors hover:text-white"
                aria-label="Email Hip Hip Videos"
              >
                info@hiphipvideos.com
              </a>
            </div>
          </motion.div>
        </div>

        {/* VIDEO INDICATORS */}
        <div
          className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2"
          aria-label="Hero background video controls"
        >
          {videos.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setVideoIndex(index)}
              aria-label={`Switch to background video ${index + 1}`}
              aria-current={videoIndex === index ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                videoIndex === index
                  ? "w-8 bg-white"
                  : "w-2 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
