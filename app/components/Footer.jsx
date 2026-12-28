import Link from "next/link";
import { industryLinks } from "../industries/links";
import { headOffice, locationLinks } from "../locations/data";
import { serviceLinks } from "../services/links";

/* =========================================
   SOCIAL LINKS
   Paste your Instagram page link between the quotes and it will show.
========================================= */

const social = [
  { name: "YouTube", href: "https://www.youtube.com/@HipHipVideosOfficial" },
  { name: "Instagram", href: "" },
].filter((item) => item.href);

const groups = [
  {
    name: "Company",
    links: [
      { name: "About", href: "/about" },
      { name: "Portfolio", href: "/portfolio" },
      { name: "Case Studies", href: "/case-studies" },
      { name: "Our Process", href: "/process" },
      { name: "Blog", href: "/blog" },
      { name: "Get a Quote", href: "/quote" },
      { name: "Book a Meeting", href: "/book-a-meeting" },
    ],
  },
  { name: "Services", links: serviceLinks },
  { name: "Industries", links: industryLinks },
  { name: "Locations", links: locationLinks },
];

const link = "text-neutral-400! transition-colors hover:text-white!";

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-white">
      <div className="mx-auto w-full max-w-[1360px] px-5 pb-7 pt-12 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:grid-cols-[1.5fr_0.7fr_1.2fr_1.3fr_1fr]">
          <div className="col-span-2 max-w-[360px] md:col-span-4 lg:col-span-1">
            <Link href="/" aria-label="HipHipVideos home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/home/logo-white.png" alt="HipHipVideos" width={190} height={26} className="-ml-2 h-auto w-[190px]" />
            </Link>
            <p className="mt-5 text-[17px] leading-[1.65] text-neutral-400">
              AI video creation company in Hyderabad, India. Product and
              business videos, made on screen.
            </p>
            <address className="mt-4 text-base not-italic leading-[1.65] text-neutral-400">
              {headOffice.address}
            </address>
            <p className="mt-4 leading-loose">
              <a href="tel:+916301022795" className={link}>{headOffice.phone}</a>
              <br />
              <a href={`mailto:${headOffice.email}`} className={link}>{headOffice.email}</a>
            </p>
          </div>
          {groups.map((group) => (
            <nav key={group.name} aria-label={group.name}>
              <h3 className="text-base font-semibold">{group.name}</h3>
              <ul className="mt-3">
                {group.links.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className={`${link} block py-1.5 text-base leading-snug`}>
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-neutral-800 pt-6 text-[15px] text-neutral-400">
          <p>© {new Date().getFullYear()} HipHipVideos</p>
          <div className="flex flex-wrap gap-x-7 gap-y-2">
            {social.map((item) => (
              <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" className={link}>
                {item.name}
              </a>
            ))}
            <Link href="/privacy-policy" className={link}>Privacy Policy</Link>
            <Link href="/Terms" className={link}>Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
