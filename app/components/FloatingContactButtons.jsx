"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { trackEvent } from "@/app/lib/analytics";

export default function FloatingContactButtons() {
  const pathname = usePathname();
  const [isIndia, setIsIndia] = useState(null);

  const phoneNumber = "916301022795";

  const whatsappMessage = encodeURIComponent(
    "Hello Hip Hip Videos, I am interested in your video creation services. I need a video for my product or business and would like to discuss my project.",
  );

  // Detect visitor country
  useEffect(() => {
    let isMounted = true;

    const detectCountry = async () => {
      try {
        const response = await fetch("https://ipapi.co/json/");

        if (!response.ok) {
          throw new Error("Country detection failed");
        }

        const data = await response.json();

        if (isMounted) {
          setIsIndia(data.country_code === "IN");
        }
      } catch (error) {
        // Fallback to browser locale if IP detection fails
        const country = navigator.language?.split("-")[1]?.toUpperCase();

        if (isMounted) {
          setIsIndia(country === "IN");
        }
      }
    };

    detectCountry();

    return () => {
      isMounted = false;
    };
  }, []);

  // Analytics events
  const handleWhatsAppClick = () => {
    trackEvent("whatsapp_click", {
      location: "floating_button",
      service: "video_creation",
    });
  };

  const handleCallClick = () => {
    trackEvent("phone_click", {
      location: "floating_button",
      service: "video_creation",
    });
  };

  const handleChatClick = () => {
    trackEvent("chat_click", {
      location: "floating_button",
      service: "video_creation",
    });
  };

  const handleMeetingClick = () => {
    trackEvent("book_meeting_click", {
      location: "floating_button",
      service: "video_creation",
    });
  };

  const buttonClass =
    "flex h-[58px] w-[58px] items-center justify-center rounded-full border border-black/10 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.3)] transition-all duration-300";

  // Avoid displaying the wrong buttons while detecting country
  // These pages have their own form, calendar and contact links.
  if (pathname === "/quote" || pathname === "/book-a-meeting") return null;

  if (isIndia === null) {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col items-end gap-3">
      {isIndia ? (
        <>
          {/* INDIA - WHATSAPP BUTTON */}
          <motion.a
            href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Hip Hip Videos on WhatsApp"
            onClick={handleWhatsAppClick}
            whileHover={{ scale: 1.08, y: -3 }}
            whileTap={{ scale: 0.94 }}
            className={buttonClass}
            style={{ color: "#25D366" }}
          >
            <svg
              viewBox="0 0 32 32"
              className="h-8 w-8"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M16 3C8.82 3 3 8.82 3 16c0 2.3.61 4.55 1.76 6.55L3 29l6.64-1.74A13 13 0 1 0 16 3Zm0 23.6a10.56 10.56 0 0 1-5.36-1.46l-.4-.24-3.94 1.03 1.05-3.84-.26-.42A10.57 10.57 0 1 1 16 26.6Z" />
              <path d="M21.8 18.7c-.32-.16-1.88-.92-2.17-1.02-.29-.11-.5-.16-.7.16-.21.32-.81 1.02-.99 1.22-.18.2-.36.23-.68.07-.32-.16-1.34-.5-2.55-1.58-.95-.84-1.58-1.9-1.77-2.22-.18-.32-.02-.5.14-.66.16-.16.32-.36.48-.55.16-.18.21-.32.32-.52.1-.21.05-.4-.02-.55-.07-.16-.70-1.70-.96-2.33-.25-.61-.52-.53-.70-.54h-.60c-.21 0-.55.07-.83.40-.28.32-1.09 1.07-1.09 2.61 0 1.54 1.12 3.03 1.28 3.24.16.21 2.20 3.36 5.34 4.71.75.32 1.34.51 1.80.65.76.24 1.45.20 2.00.12.61-.09 1.86-.76 2.13-1.50.27-.73.27-1.36.19-1.50-.08-.14-.29-.22-.61-.38Z" />
            </svg>
          </motion.a>

          {/* INDIA - CALL BUTTON */}
          <motion.a
            href={`tel:+${phoneNumber}`}
            aria-label="Call Hip Hip Videos"
            onClick={handleCallClick}
            whileHover={{ scale: 1.08, y: -3 }}
            whileTap={{ scale: 0.94 }}
            className={buttonClass}
            style={{ color: "#2563EB" }}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
              />
            </svg>
          </motion.a>
        </>
      ) : (
        <>
          {/* INTERNATIONAL - GENERIC CHAT BUTTON */}
          <motion.a
            href="/quote"
            aria-label="Chat with Hip Hip Videos"
            onClick={handleChatClick}
            whileHover={{ scale: 1.08, y: -3 }}
            whileTap={{ scale: 0.94 }}
            className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white text-blue-600 shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-all duration-300"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-8 w-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z" />
            </svg>
          </motion.a>

          {/* INTERNATIONAL - BOOK A MEETING BUTTON */}
          <motion.a
            href="/book-a-meeting"
            aria-label="Book a meeting"
            onClick={handleMeetingClick}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.96 }}
            className="flex min-h-[64px] min-w-[190px] items-center justify-center gap-2 rounded-full bg-black px-7 py-4 text-sm font-semibold text-white shadow-lg transition-colors duration-300 hover:bg-neutral-800"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="17" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>

            <span className="text-white">Book a Meeting</span>
          </motion.a>
        </>
      )}
    </div>
  );
}
