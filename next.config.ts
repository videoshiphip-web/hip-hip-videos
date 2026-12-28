import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Addresses that were linked on the site but never existed.
      { source: "/meeting", destination: "/book-a-meeting", permanent: false },
      { source: "/contact", destination: "/quote", permanent: true },
      { source: "/work", destination: "/portfolio", permanent: true },
      { source: "/services/commercial-video-creation", destination: "/services/commercial-video-production", permanent: true },
      { source: "/services/business-video-creation", destination: "/services/explainer-videos", permanent: true },
      { source: "/services/product-video-creation", destination: "/services/product-video-production", permanent: true },
      { source: "/services/explainer-video-creation", destination: "/services/explainer-videos", permanent: true },
      { source: "/services/motion-graphics-animation", destination: "/services/animation-motion-graphics", permanent: true },
      // Service pages that have been combined with another page.
      { source: "/services/corporate-video-production", destination: "/services/explainer-videos", permanent: true },
      { source: "/services/3d-product-animation", destination: "/services/animation-motion-graphics", permanent: true },
      { source: "/services/motion-graphics", destination: "/services/animation-motion-graphics", permanent: true },
      { source: "/services/fashion-video-production", destination: "/industries/fashion", permanent: true },
      { source: "/services/d2c-video-production", destination: "/industries/d2c-brands", permanent: true },
      // Industry pages that have been combined with another page.
      { source: "/industries/apps-saas", destination: "/services/saas-video-production", permanent: true },
      { source: "/industries/real-estate", destination: "/services/real-estate-video-production", permanent: true },
      { source: "/industries/corporate", destination: "/services/explainer-videos", permanent: true },
      { source: "/industries/consumer-products", destination: "/industries/d2c-brands", permanent: true },
      { source: "/industries/automotive", destination: "/industries", permanent: false },
      // Old case study addresses open the main Case Studies page.
      {
        source:
          "/case-studies/:slug(technology-saas-video-production|real-estate-video-production|product-video-production|corporate-video-production|healthcare-video-production|education-video-production|calendly|owlet|slurrp-farm)",
        destination: "/case-studies",
        permanent: false,
      },
      // Old city pages now open their country page. Hyderabad keeps its own.
      {
        source:
          "/locations/:country(usa|uae|uk|saudi-arabia|india)/:city((?!hyderabad$)[^/]+)",
        destination: "/locations/:country",
        permanent: true,
      },
      // Countries without a page open the main Locations page.
      {
        source:
          "/locations/:country(canada|australia|singapore|germany|france|netherlands|new-zealand|south-africa|qatar|kuwait|oman|bahrain)/:city*",
        destination: "/locations",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
