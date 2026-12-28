import Image from "next/image";
import Link from "next/link";
import CaseStudies from "./components/CaseStudies";
import HomeVideos from "./home/HomeVideos";
import QuoteForm from "./home/QuoteForm";
import styles from "./home/home.module.css";
import { logos } from "./home/logos";
import { industryLinks } from "./industries/links";
import { headOffice, locationLinks } from "./locations/data";
import { faqSchema, SITE_URL, StructuredData } from "./locations/parts";
import { serviceLinks } from "./services/links";

const title = "AI Video Creation Company for Products & Brands | HipHipVideos";
const description =
  "HipHipVideos is an AI video creation company in Hyderabad, India. Product ads, demos and explainers made with AI and animation, without a shoot.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "HipHipVideos",
    type: "website",
    images: [`${SITE_URL}/og-image.jpg`],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

/* =========================================
   TEXT ON THE HOME PAGE
========================================= */

const serviceText = {
  "/services/commercial-video-production": "Short films that make people want your product.",
  "/services/product-video-production": "Show how it works and why it helps.",
  "/services/saas-video-production": "Make your app or software easy to understand.",
  "/services/real-estate-video-production": "Show a home or project before it’s built.",
  "/services/franchise-videos": "Bring in partners for your next location.",
  "/services/pitch-videos": "Explain your idea to investors in two minutes.",
  "/services/explainer-videos": "Tell people what your company does.",
  "/services/ai-video-creation": "Realistic scenes without a camera.",
  "/services/animation-motion-graphics": "3D, 2D and moving graphics for any story.",
};

const services = [
  ...serviceLinks.map((service) => ({ ...service, text: serviceText[service.href] })),
  { name: "Not Sure Yet?", href: "/quote", text: "Tell us your goal and we’ll suggest the right video." },
];

const steps = [
  ["Tell us the goal", "Share your product, who it’s for and when you need the video."],
  ["Approve the idea", "See the script and still frames first, and ask for changes."],
  ["We create it", "Scenes, voice, music and text, all made on screen by our team."],
  ["Get every size", "Wide, square and vertical files, ready for each place you post."],
];

const testimonials = [
  {
    quote:
      "The team understood what we wanted from the video and made the entire process easy. The final output looked great, and the product was presented exactly the way we had imagined.",
    name: "Ashar",
    company: "Zomoz",
  },
  {
    quote:
      "Working with Hip Hip Videos was a smooth experience. They understood our requirements, shared creative ideas and delivered a video that communicated our message clearly.",
    name: "Swaroop",
    company: "Buildone",
  },
  {
    quote:
      "We wanted something more engaging than a traditional product video. The team brought a creative approach to the visuals and made the final video feel much more interesting.",
    name: "Krithika",
    company: "Euro Kids",
  },
];

const cities = {
  "/locations/usa": "New York, San Francisco, Los Angeles, Austin, Miami",
  "/locations/uae": "Dubai, Abu Dhabi, Sharjah",
  "/locations/uk": "London, Manchester, Birmingham",
  "/locations/saudi-arabia": "Riyadh, Jeddah",
  "/locations/india": "Brands and startups across the country",
  "/locations/india/hyderabad": "Head office and creative team",
};

const faqs = [
  ["What does a video creation company do?", "It makes your whole video on screen, using AI, animation and motion graphics. A video production company films it with cameras, crew and locations."],
  ["Do you shoot video?", "No. Everything is created on screen. If you have your own footage, we can add graphics, effects and new scenes to it."],
  ["How much does a video cost?", "It depends on the length, the style and the number of scenes. Tell us what you need and we’ll send you a clear quote."],
  ["How long does it take?", "As little as 10% of the time a shoot would take. The length and style decide the exact date."],
  ["What do you need from us to start?", "Photos or design files of your product, your logo, and a few lines about who the video is for. We write the script."],
  ["Do you work with companies outside India?", "Yes. We work from Hyderabad with clients in other countries. Meetings, reviews and delivery all happen online."],
  ["Can we get the video in other languages?", "Yes. Tell us which languages at the start, so that we can plan the voice and the text on screen."],
].map(([question, answer]) => ({ question, answer }));

/* =========================================
   SHARED STYLES
========================================= */

const wide = "mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10";
const space = "py-14 lg:py-[78px]";
const heading =
  "text-balance text-[36px] font-semibold leading-[1.03] tracking-[-0.045em] sm:text-[46px] lg:text-[66px]";
const lead = "text-lg leading-[1.6] text-neutral-600 lg:text-[19px]";
// The "!" is needed because globals.css sets a colour on every link.
const lineDark =
  "inline-flex min-h-[52px] items-center rounded-full border border-neutral-500 px-6 font-semibold transition-colors hover:bg-white hover:text-black!";
const lineLight =
  "inline-flex min-h-[52px] items-center rounded-full border border-neutral-950 px-6 font-semibold transition-colors hover:bg-neutral-950 hover:text-white!";
const rowName =
  "font-semibold tracking-[-0.035em] underline-offset-[6px] group-hover:underline";

function LogoRow({ copy = false }) {
  return (
    <ul aria-hidden={copy || undefined} className="flex">
      {logos.map((logo) => (
        <li key={logo.file} className="flex h-[72px] w-[180px] shrink-0 items-center justify-center sm:w-[220px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/home/logos/${logo.file}.png`}
            alt={copy ? "" : logo.name}
            width={logo.width}
            height={logo.height}
            decoding="async"
          />
        </li>
      ))}
    </ul>
  );
}

function Stat({ before, number, after }) {
  return (
    <p className="flex-1 basis-[130px]">
      <span className="block text-lg font-semibold">{before}</span>
      <span className="mt-2.5 block text-[64px] font-semibold leading-[0.85] tracking-[-0.06em] lg:text-[96px]">
        {number}
      </span>
      <span className="mt-3 block max-w-[190px] text-[17px] leading-[1.4] text-neutral-600">
        {after}
      </span>
    </p>
  );
}

export default function Home() {
  return (
    <div className="-mt-10 bg-white lg:pt-2.5 text-neutral-950">
      <StructuredData data={[faqSchema(faqs)]} />

      {/* 1. Opening */}
      <section
        className={`${styles.hero} relative flex flex-col-reverse overflow-hidden bg-black text-white lg:h-[clamp(580px,47vw,700px)] lg:flex-row lg:items-center`}
      >
        <div
          role="img"
          aria-label="A perfume bottle changing from a 3D wireframe into a finished film shot"
          className="relative h-[min(96vw,520px)] w-full overflow-hidden lg:absolute lg:inset-0 lg:h-auto"
        >
          <Image
            src="/home/bottle-model.jpg"
            alt=""
            fill
            preload
            sizes="(min-width: 1024px) 100vw, 200vw"
            className="object-cover object-[91%_40%] lg:object-[72%_40%]"
          />
          <Image
            src="/home/bottle-film.jpg"
            alt=""
            fill
            preload
            sizes="(min-width: 1024px) 100vw, 200vw"
            className={`${styles.film} object-cover object-[91%_40%] lg:object-[72%_40%]`}
          />
          <span aria-hidden="true" className={`${styles.line} absolute inset-y-0 -ml-px w-0.5 bg-white`}>
            <span className="absolute bottom-6 right-4 hidden whitespace-nowrap rounded-full bg-black/80 px-3.5 py-2 text-[15px] font-medium lg:block">
              3D model
            </span>
            <span className="absolute bottom-6 left-4 hidden whitespace-nowrap rounded-full bg-black/80 px-3.5 py-2 text-[15px] font-medium lg:block">
              Finished film
            </span>
          </span>
        </div>
        <div className={`${wide} relative`}>
          <div className="max-w-[640px] pb-9 pt-11 lg:max-w-[46%] lg:p-0">
            <h1 className="text-balance text-[42px] font-semibold leading-none tracking-[-0.05em] sm:text-[52px] lg:text-[clamp(50px,5vw,74px)]">
              AI video creation company for products and brands
            </h1>
            <p className="mt-6 max-w-[460px] text-[17px] leading-[1.6] text-neutral-300 lg:text-[19px]">
              We turn your product into a film without a shoot. Up to 90% less
              budget, in as little as 10% of the time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#quote"
                className="inline-flex min-h-[56px] items-center rounded-full bg-white px-7 text-[17px] font-semibold text-black! transition-colors hover:bg-neutral-200"
              >
                Get a Free Quote
              </a>
              <a href="#videos" className={`${lineDark} min-h-[56px] text-[17px]`}>
                Watch Our Videos
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Companies */}
      <section aria-labelledby="companies" className="py-12">
        <h2 id="companies" className="px-5 text-center text-[22px] font-semibold tracking-[-0.03em] lg:text-[28px]">
          Companies we collaborate with
        </h2>
        <div className={`${styles.logoRow} mt-7 overflow-hidden`}>
          <div className={`${styles.logos} flex w-max`}>
            <LogoRow />
            <LogoRow copy />
          </div>
        </div>
      </section>

      {/* 3. Videos */}
      <section id="videos" className="scroll-mt-20 bg-neutral-950 text-white">
        <div className={`${wide} ${space}`}>
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
            <h2 className={heading}>Our video portfolio</h2>
            <Link href="/portfolio" className={lineDark}>
              See all videos
            </Link>
          </div>
          <HomeVideos />
        </div>
      </section>

      {/* 4. Why no shoot */}
      <section className={`${wide} ${space}`}>
        <div className="flex flex-wrap items-end justify-between gap-x-20 gap-y-9">
          <div className="max-w-[700px]">
            <h2 className={heading}>Video creation, not video production</h2>
            <p className={`${lead} mt-5 max-w-[580px]`}>
              A production company books a shoot. We create the whole video on
              screen with AI, 2D and 3D animation and motion graphics, so your
              budget goes into the film.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-7 lg:gap-x-14">
            <Stat before="Up to" number="90%" after="less budget than a conventional shoot" />
            <Stat before="As little as" number="10%" after="of the time a shoot takes" />
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-[28px] bg-neutral-100 p-7 lg:p-12">
            <h3 className="text-[26px] font-semibold tracking-[-0.03em]">With a shoot</h3>
            <ul className="mt-6 text-lg leading-[1.4] text-neutral-600 lg:text-[19px]">
              {["Find and book every location", "Hire actors, crew and equipment", "Send your product to the set", "Film again to change a scene"].map((item) => (
                <li key={item} className="border-t border-neutral-300 py-[18px] last:pb-0">{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[28px] bg-neutral-950 p-7 text-white lg:p-12">
            <h3 className="text-[26px] font-semibold tracking-[-0.03em]">With HipHipVideos</h3>
            <ul className="mt-6 text-lg leading-[1.4] lg:text-[19px]">
              {["Any location, created on screen", "No camera, crew or studio", "Send us photos or design files", "Change a scene without a new shoot"].map((item) => (
                <li key={item} className="border-t border-neutral-700 py-[18px] last:pb-0">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Services */}
      <section className={`${wide} pb-14 lg:pb-[78px]`}>
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <h2 className={heading}>What video do you need?</h2>
          <Link href="/services" className={lineLight}>All services</Link>
        </div>
        <div className="mt-9 grid gap-x-12 md:grid-cols-2">
          {services.map((service) => (
            <Link
              key={service.name}
              href={service.href}
              className="group flex items-center justify-between gap-6 border-t border-neutral-300 py-[18px]"
            >
              <span>
                <h3 className={`${rowName} text-[22px] leading-tight lg:text-[28px]`}>{service.name}</h3>
                <p className="mt-1 text-[17px] leading-normal text-neutral-600">{service.text}</p>
              </span>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. How it works */}
      <section className="px-3 sm:px-5 lg:px-6">
        <div className="rounded-[28px] bg-neutral-100 p-8 md:rounded-[32px] lg:p-[72px]">
          <h2 className={heading}>You approve it before anything moves</h2>
          <ol className="mt-10 grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([name, text], index) => (
              <li key={name} className="border-t-2 border-neutral-950 pt-5">
                <h3 className="text-2xl font-semibold tracking-[-0.03em]">{index + 1}. {name}</h3>
                <p className="mt-2.5 text-[17px] leading-[1.6] text-neutral-600">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Industries */}
      <section className={`${wide} ${space} grid gap-x-20 gap-y-9 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]`}>
        <div>
          <h2 className={heading}>Videos for your industry</h2>
          <p className={`${lead} mt-5 max-w-[480px]`}>
            A face cream, a drill and a new apartment block each need a
            different film. Pick yours to see how we’d approach it.
          </p>
        </div>
        <ul className="flex flex-wrap content-start gap-3">
          {industryLinks.map((industry) => (
            <li key={industry.name}>
              <Link
                href={industry.href}
                className="inline-flex min-h-[52px] items-center rounded-full bg-neutral-100 px-5 text-[17px] font-medium tracking-[-0.02em] transition-colors hover:bg-neutral-950 hover:text-white! lg:min-h-[58px] lg:px-[26px] lg:text-[21px]"
              >
                {industry.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 8. Case studies */}
      <CaseStudies />

      {/* 9. Testimonials */}
      <section className={`${wide} ${space}`}>
        <h2 className={heading}>What our clients say</h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {testimonials.map((item) => (
            <figure key={item.name} className="flex flex-col justify-between gap-9 rounded-[28px] bg-neutral-100 p-7 lg:p-10">
              <blockquote className="text-lg leading-[1.55] tracking-[-0.01em] lg:text-xl lg:leading-[1.55]">“{item.quote}”</blockquote>
              <figcaption className="text-[17px] text-neutral-600">
                <span className="block text-[21px] font-semibold tracking-[-0.02em] text-neutral-950">{item.name}</span>
                {item.company}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 10. Locations */}
      <section className={`${wide} pb-14 lg:pb-[78px]`}>
        <div className="flex flex-wrap justify-between gap-x-20 gap-y-6">
          <h2 className={`${heading} max-w-[720px]`}>Made in Hyderabad, for brands everywhere</h2>
          <p className={`${lead} max-w-[480px]`}>
            Our creative team works from Hyderabad, with a local contact in the
            US, UK, UAE and Saudi Arabia. Reviews and delivery happen online.
          </p>
        </div>
        <div className="mt-9 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
          {locationLinks.map((place) => (
            <Link key={place.href} href={place.href} className="group border-t border-neutral-300 py-6">
              <h3 className={`${rowName} text-[26px] leading-tight`}>{place.name.replace(" (Head Office)", "")}</h3>
              <p className="mt-1.5 text-[17px] leading-normal text-neutral-600">{cities[place.href]}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 11. Questions */}
      <section className={`${wide} grid gap-x-20 gap-y-9 pb-14 lg:grid-cols-[1fr_2fr] lg:pb-[78px]`}>
        <h2 className={heading}>Questions, answered</h2>
        <div className="border-b border-neutral-300">
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0} className="group border-t border-neutral-300">
              <summary className="flex min-h-[66px] cursor-pointer list-none items-center justify-between gap-6 py-3 text-lg font-semibold tracking-[-0.02em] focus-visible:outline-neutral-950 sm:text-xl [&::-webkit-details-marker]:hidden">
                {faq.question}
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 shrink-0 transition-transform group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className="max-w-[720px] pb-7 text-lg leading-[1.65] text-neutral-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 12. Quote form */}
      <section id="quote" className="scroll-mt-24 px-3 pb-6 sm:px-5 lg:px-6">
        <div className="grid gap-x-20 gap-y-12 rounded-[28px] bg-neutral-950 p-6 py-10 text-white sm:p-12 md:rounded-[32px] lg:grid-cols-2 lg:p-[72px]">
          <div className="flex flex-col justify-between gap-10">
            <div>
              <h2 className="max-w-[560px] text-balance text-[40px] font-semibold leading-[1.03] tracking-[-0.045em] sm:text-[54px] lg:text-[72px]">
                Tell us what you’re selling
              </h2>
              <p className="mt-6 max-w-[460px] text-lg leading-[1.65] text-neutral-300 lg:text-[19px]">
                We’ll reply with an idea for your video and a clear quote.
              </p>
            </div>
            <dl className="text-[17px] text-neutral-400">
              <div className="border-t border-neutral-700 py-[18px]">
                <dt>Call or WhatsApp</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-white">
                  <a href="tel:+916301022795">{headOffice.phone}</a>
                </dd>
              </div>
              <div className="border-t border-neutral-700 pt-[18px]">
                <dt>Email</dt>
                <dd className="mt-1 text-xl font-semibold tracking-[-0.03em] text-white sm:text-2xl">
                  <a href={`mailto:${headOffice.email}`}>{headOffice.email}</a>
                </dd>
              </div>
            </dl>
          </div>
          <QuoteForm />
        </div>
      </section>
    </div>
  );
}
