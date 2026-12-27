import Image from "next/image";
import Link from "next/link";
import {
  breadcrumbs,
  buttonBlack,
  ContactPanel,
  Faqs,
  faqSchema,
  heading,
  SITE_URL,
  StructuredData,
} from "../locations/parts";
import { getService, serviceCards, serviceFaqs, servicePages } from "./data";
import { ServiceDrawing } from "./drawings";

const title = "Video Creation Services: AI and Animation";
const description =
  "AI and animated video creation services: product ads, demos, app, real estate, franchise and pitch videos, and explainers. No camera, crew or studio.";

export const metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/services`,
    siteName: "HipHipVideos",
    type: "website",
  },
};

const wide = "mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10";
const rounded = "rounded-[20px] sm:rounded-3xl";
const cardName =
  "font-semibold leading-[1.15] tracking-[-0.03em] underline-offset-[6px] group-hover:underline";
const faqs = serviceFaqs.map(([question, answer]) => ({ question, answer }));

const photos = {
  "product-ads": {
    src: "/industry-images/shoes.jpg",
    alt: "Neeman’s slip-on shoes in several colours",
  },
  "product-demos": {
    src: "/service-images/borosil-stove.jpg",
    alt: "Borosil glass container of curry over a gas flame",
  },
};

const steps = [
  ["Tell us the goal", "Share your product, who it’s for and when you need the video."],
  ["Approve the idea", "You see the script and still frames before anything moves."],
  ["We create it", "Scenes, voice, music and text, all made on screen by our team."],
  ["You get every size", "Wide, square and vertical files, ready for each place you post."],
];

function Card({ service }) {
  const photo = photos[service.slug];

  return (
    <Link href={service.path} className="group block">
      {photo ? (
        <div className={`relative aspect-video overflow-hidden bg-neutral-200 ${rounded}`}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            preload
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <div
          className={`bg-neutral-100 p-6 transition-colors group-hover:bg-neutral-200 sm:p-8 ${rounded}`}
        >
          <ServiceDrawing slug={service.slug} className="w-full" />
        </div>
      )}
      <h3 className={`mt-5 text-[26px] ${photo ? "lg:text-[30px]" : ""} ${cardName}`}>
        {service.name}
      </h3>
      <p className="mt-2 text-[17px] leading-relaxed text-neutral-600">
        {service.short}
      </p>
    </Link>
  );
}

function Method({ href, name, text, button, children }) {
  return (
    <Link href={href} className="group block">
      <div
        className={`relative aspect-[4/3] overflow-hidden bg-[#1c1c1c] ${rounded}`}
      >
        {children}
      </div>
      <h3 className="mt-6 text-[28px] font-semibold leading-[1.15] tracking-[-0.03em] lg:text-[32px]">
        {name}
      </h3>
      <p className="mt-3 max-w-[520px] text-lg leading-[1.6] text-neutral-300">
        {text}
      </p>
      <span className="mt-6 inline-flex min-h-[52px] items-center rounded-full border border-neutral-500 px-6 font-semibold transition-colors group-hover:bg-white group-hover:text-black">
        {button}
      </span>
    </Link>
  );
}

function Saving({ title: name }) {
  return (
    <div>
      <h3 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.035em] lg:text-[32px]">
        {name}
      </h3>
      <p className="mt-7 text-neutral-700">A conventional shoot</p>
      <div className="mt-2 h-11 rounded-[10px] bg-neutral-400" />
      <p className="mt-4 font-semibold">Created on screen</p>
      <div className="mt-2 h-11 w-[10%] rounded-[10px] bg-neutral-950" />
    </div>
  );
}

export default function ServicesPage() {
  const ai = getService("ai-video");
  const animation = getService("animation");

  return (
    <div className="bg-white text-neutral-950">
      <StructuredData
        data={[
          breadcrumbs([
            ["Home", "/"],
            ["Services", "/services"],
          ]),
          {
            "@type": "ItemList",
            name: "HipHipVideos services",
            itemListElement: servicePages.map((service, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: service.name,
              url: `${SITE_URL}${service.path}`,
            })),
          },
          faqSchema(faqs),
        ]}
      />

      <section
        className={`${wide} flex flex-wrap items-end justify-between gap-x-16 gap-y-8 pb-14 pt-8 md:pb-[72px] md:pt-16 lg:flex-nowrap`}
      >
        <h1 className="max-w-[860px] text-balance text-[44px] font-semibold leading-[1.01] tracking-[-0.05em] sm:text-[62px] lg:text-[84px]">
          Video creation services, without the shoot
        </h1>
        <div className="max-w-[420px] lg:w-[400px] lg:shrink-0">
          <p className="text-lg leading-[1.65] text-neutral-600">
            We create product, app and business videos on screen, with AI and
            animation. Tell us what the video has to do and we’ll take it from
            there.
          </p>
          <Link href="/quote" className={`mt-6 ${buttonBlack}`}>
            Get a Free Quote
          </Link>
        </div>
      </section>

      <section className={`${wide} pb-20 md:pb-[120px]`}>
        <h2 className="text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.04em] lg:text-[48px]">
          What does your video need to do?
        </h2>
        <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-12 lg:gap-y-12">
          {serviceCards.slice(0, 2).map((service) => (
            <Card key={service.slug} service={service} />
          ))}
        </div>
        <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-3 lg:mt-12">
          {serviceCards.slice(2, 5).map((service) => (
            <Card key={service.slug} service={service} />
          ))}
        </div>
        <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-12">
          {serviceCards.slice(5).map((service) => (
            <Card key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <section className="bg-neutral-950 py-16 text-white md:py-28">
        <div className={wide}>
          <h2 className={heading}>Two ways to make it</h2>
          <div className="mt-10 grid gap-x-6 gap-y-14 md:mt-14 md:grid-cols-2">
            <Method
              href={ai.path}
              name="AI video"
              text="Best when it should look real: people, places, food, fabric and light."
              button="See AI video"
            >
              <Image
                src={ai.hero.src}
                alt={ai.hero.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-right"
              />
            </Method>
            <Method
              href={animation.path}
              name="Animation & motion graphics"
              text="Best when it needs explaining: inner parts, screens, numbers and ideas."
              button="See animation"
            >
              <ServiceDrawing slug="animation" className="h-full w-full" />
            </Method>
          </div>
          <p className="mt-14 max-w-[760px] text-lg leading-[1.6] text-neutral-300 sm:text-xl">
            Not sure which one you need? Many videos use both. We’ll suggest
            what fits your product and your budget.
          </p>
        </div>
      </section>

      <section
        className={`${wide} flex flex-wrap items-end justify-between gap-x-16 gap-y-8 py-20 md:py-[120px]`}
      >
        <h2 className="text-[48px] font-semibold leading-none tracking-[-0.05em] sm:text-[68px] lg:text-[92px]">
          <span className="block">No camera. </span>
          <span className="block">No crew. </span>
          <span className="block">No studio.</span>
        </h2>
        <p className="max-w-[440px] text-lg leading-[1.65] text-neutral-700 sm:text-[19px]">
          We don’t shoot video. If you already have footage, we can add
          graphics, effects and new scenes to it.
        </p>
      </section>

      <section className="px-3 sm:px-5 md:px-6">
        <div className="rounded-[20px] bg-neutral-100 p-6 py-12 sm:rounded-[28px] sm:p-12 md:rounded-[32px] lg:p-[72px]">
          <h2 className="text-[34px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[44px] lg:text-[56px]">
            What that saves you
          </h2>
          <div className="mt-10 grid gap-14 md:grid-cols-2 lg:mt-14 lg:gap-[72px]">
            <Saving title="Up to 90% less budget" />
            <Saving title="In as little as 10% of the time" />
          </div>
          <p className="mt-12 max-w-[760px] text-[17px] leading-[1.6] text-neutral-700">
            The saving depends on the video. Your quote will show the exact
            price and delivery date.
          </p>
        </div>
      </section>

      <section className={`${wide} pt-20 md:pt-[120px]`}>
        <h2 className={heading}>How it works</h2>
        <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
          {steps.map(([name, text], index) => (
            <li key={name} className="border-t-2 border-neutral-950 pt-5">
              <p className="text-[17px] text-neutral-500">Step {index + 1}</p>
              <h3 className="mt-3 text-[26px] font-semibold leading-[1.2] tracking-[-0.03em]">
                {name}
              </h3>
              <p className="mt-3 text-[17px] leading-[1.65] text-neutral-600">
                {text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <Faqs title="Common questions" items={faqs} />
      <ContactPanel title="Tell us what you need" />
    </div>
  );
}
