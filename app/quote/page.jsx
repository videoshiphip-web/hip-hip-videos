import { Suspense } from "react";
import QuoteForm from "../home/QuoteForm";
import { headOffice } from "../locations/data";
import { breadcrumbs, Faqs, faqSchema, SITE_URL, StructuredData } from "../locations/parts";
import QuotePageForm from "./QuotePageForm";

const title = "Get a Free Video Quote or Book a Meeting";
const description =
  "Tell HipHipVideos about your product and get an idea and a quote for your AI or animated video. No shoot needed. Call or WhatsApp +91 63010 22795.";

export const metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/quote` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/quote`,
    siteName: "HipHipVideos",
    type: "website",
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

const wide = "mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10";

const contacts = [
  ["Call", headOffice.phone, "tel:+916301022795"],
  ["WhatsApp", "Chat with us", `https://wa.me/${headOffice.whatsapp}`],
  ["Email", headOffice.email, `mailto:${headOffice.email}`],
];

const steps = [
  ["We study your product", "We look at what you sell and who it’s for, and ask about anything that’s missing."],
  ["You get an idea and a quote", "You’ll know what the video could be, what’s included and what it costs."],
  ["You approve before we start", "See the script and still frames first. Nothing moves until you’re happy."],
];

const faqs = [
  ["What should I send you?", "Photos or design files of your product, your logo, and a few lines about who the video is for. We write the script."],
  ["What decides the price?", "The length, the style and the number of scenes. Your quote lists what’s included, with the rounds of changes."],
  ["What if I don’t know which video I need?", "Choose “Not sure yet” in the form and tell us your goal. We’ll suggest the right video."],
  ["Can we meet online?", "Yes. Choose “A meeting” in the form and give us a day, a time and your city. We’ll reply to confirm it."],
].map(([question, answer]) => ({ question, answer }));

export default function QuotePage() {
  return (
    <div className="-mt-10 bg-white text-neutral-950 lg:pt-2.5">
      <StructuredData
        data={[
          breadcrumbs([
            ["Home", "/"],
            ["Get a Quote", "/quote"],
          ]),
          faqSchema(faqs),
        ]}
      />

      <section className="bg-neutral-950 text-white">
        <div className={`${wide} grid gap-x-20 gap-y-10 py-11 lg:grid-cols-2 lg:py-16`}>
          <div className="flex flex-col justify-between gap-10">
            <div>
              <h1 className="max-w-[600px] text-balance text-[42px] font-semibold leading-none tracking-[-0.05em] sm:text-[56px] lg:text-[clamp(56px,5.4vw,78px)]">
                Get a free quote for your video
              </h1>
              <p className="mt-6 max-w-[460px] text-[17px] leading-[1.6] text-neutral-300 lg:text-[19px]">
                Tell us what you’re selling. We’ll reply with an idea for your
                video and a clear quote.
              </p>
            </div>
            <dl className="hidden text-[17px] text-neutral-400 lg:block">
              {contacts.map(([name, value, href]) => (
                <div key={name} className="flex items-baseline justify-between gap-6 border-t border-neutral-700 py-[18px] last:pb-0">
                  <dt>{name}</dt>
                  <dd className="text-xl font-semibold tracking-[-0.02em] text-white">
                    <a href={href}>{value}</a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <Suspense fallback={<QuoteForm full />}>
            <QuotePageForm />
          </Suspense>

          <dl className="text-[17px] text-neutral-400 lg:hidden">
            {contacts.map(([name, value, href]) => (
              <div key={name} className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-neutral-700 py-[18px] last:pb-0">
                <dt>{name}</dt>
                <dd className="font-semibold text-white">
                  <a href={href}>{value}</a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`${wide} pt-14 lg:pt-[78px]`}>
        <h2 className="text-balance text-[36px] font-semibold leading-[1.03] tracking-[-0.045em] sm:text-[46px] lg:text-[60px]">
          What happens next
        </h2>
        <ol className="mt-10 grid gap-x-7 gap-y-9 md:grid-cols-3">
          {steps.map(([name, text], index) => (
            <li key={name} className="border-t-2 border-neutral-950 pt-5">
              <h3 className="text-2xl font-semibold leading-tight tracking-[-0.03em]">
                {index + 1}. {name}
              </h3>
              <p className="mt-2.5 max-w-[380px] text-[17px] leading-[1.6] text-neutral-600">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Faqs title="Before you ask" items={faqs} />
    </div>
  );
}
