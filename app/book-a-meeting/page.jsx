import { headOffice } from "../locations/data";
import { breadcrumbs, SITE_URL, StructuredData } from "../locations/parts";

/* =========================================
   GOOGLE CALENDAR BOOKING PAGE
   Days, hours and questions are changed in Google Calendar, not here.
   Only change this link if you make a new booking page.
========================================= */
const calendar =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0XhcBBwzmZbdhwLpl5y9u8_O95HV2phPtdcMwH4CNv2HrSS8QfWW7NiUxBM0LUSSUm1MIeUHhv";

const title = "Book a Free 30-Minute Video Meeting";
const description =
  "Pick a day and time to talk to HipHipVideos about your product ad, demo, app or explainer video. A free 30-minute online meeting, wherever you are.";

export const metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/book-a-meeting` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/book-a-meeting`,
    siteName: "HipHipVideos",
    type: "website",
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

const wide = "mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10";

const topics = [
  ["Your product", "What you sell, who buys it and what the video should achieve."],
  ["The right video", "Which type fits, how long it should be and examples in that style."],
  ["Cost and timing", "What decides the price, and what we need from you to start."],
];

export default function BookAMeetingPage() {
  return (
    <div className="-mt-10 bg-white text-neutral-950 lg:pt-2.5">
      <StructuredData
        data={[
          breadcrumbs([
            ["Home", "/"],
            ["Book a Meeting", "/book-a-meeting"],
          ]),
        ]}
      />

      <section className="bg-neutral-950 text-white">
        <div className={`${wide} flex flex-wrap items-end justify-between gap-x-16 gap-y-4 py-9 lg:py-12`}>
          <h1 className="text-balance text-[38px] font-semibold leading-none tracking-[-0.05em] sm:text-[52px] lg:text-[64px]">
            Book a 30‑minute meeting
          </h1>
          <p className="max-w-[440px] text-[17px] leading-[1.6] text-neutral-300 lg:text-[19px]">
            Pick a time that suits you. We’ll talk about your product and the
            video it needs. It’s free.
          </p>
        </div>
      </section>

      <section aria-label="Choose a day and time" className="mx-auto w-full max-w-[1180px] sm:px-5">
        <iframe
          src={`${calendar}?gv=true`}
          title="Choose a day and time for your meeting"
          className="block h-[1080px] w-full border-0 bg-white"
        />
        <p className="px-5 pb-2 pt-4 text-center text-[17px] leading-[1.6] text-neutral-600">
          Can’t see the calendar?{" "}
          <a href={calendar} target="_blank" rel="noopener noreferrer" className="font-semibold text-neutral-950! underline! underline-offset-4">
            Open it in a new tab
          </a>{" "}
          or{" "}
          <a href={`https://wa.me/${headOffice.whatsapp}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-neutral-950! underline! underline-offset-4">
            message us on WhatsApp
          </a>
          .
        </p>
      </section>

      <section className={`${wide} py-14 lg:py-[78px]`}>
        <h2 className="text-balance text-[36px] font-semibold leading-[1.03] tracking-[-0.045em] sm:text-[46px] lg:text-[60px]">
          What we’ll talk about
        </h2>
        <ul className="mt-10 grid gap-x-7 gap-y-9 md:grid-cols-3">
          {topics.map(([name, text]) => (
            <li key={name} className="border-t-2 border-neutral-950 pt-5">
              <h3 className="text-2xl font-semibold leading-tight tracking-[-0.03em]">{name}</h3>
              <p className="mt-2.5 max-w-[380px] text-[17px] leading-[1.6] text-neutral-600">{text}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
