import { caseStudies } from "./case-studies/data";
import { industryPages } from "./industries/data";
import { locationLinks } from "./locations/data";

const baseUrl = "https://hiphipvideos.com";

export default function sitemap() {
  const now = new Date();

  // Main website pages
  const mainPages = [
    "",
    "/about",
    "/process",
    "/quote",
    "/portfolio",
    "/case-studies",
    "/services",
    "/industries",
    "/blog",
    "/locations",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1.0 : 0.8,
  }));

  // Services
  const services = [
    "commercial-video-production",
    "corporate-video-production",
    "product-video-production",
    "explainer-videos",
    "pitch-videos",
    "franchise-videos",
    "fashion-video-production",
    "real-estate-video-production",
    "d2c-video-production",
    "saas-video-production",
    "3d-product-animation",
    "motion-graphics",
  ].map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  // Industries
  const industries = industryPages.map(({ slug }) => ({
    url: `${baseUrl}/industries/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Blog pages
  const blogs = [
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  // Location pages
  const locationPages = locationLinks.map((location) => ({
    url: `${baseUrl}${location.href}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Case study pages
  const caseStudyPages = caseStudies.map(({ slug }) => ({
    url: `${baseUrl}/case-studies/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Legal pages
  const legalPages = [
    {
      url: `${baseUrl}/Terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  return [
    ...mainPages,
    ...services,
    ...industries,
    ...blogs,
    ...locationPages,
    ...caseStudyPages,
    ...legalPages,
  ];
}
