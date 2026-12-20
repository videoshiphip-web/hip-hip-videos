import "./globals.css";
import { Inter } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingContactButtons from "./components/FloatingContactButtons";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const siteUrl = "https://www.hiphipvideos.com";

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "HipHipVideos | Product & Business Video Production",
    template: "%s | HipHipVideos",
  },

  description:
    "HipHipVideos creates high-quality product and business videos for brands, startups and companies. Explore commercial videos, corporate films, product videos, SaaS videos, AI video ads, animations and brand storytelling.",

  keywords: [
    "product video production",
    "business video production",
    "product video company",
    "business video production company",
    "commercial video production",
    "corporate video production",
    "product advertisement videos",
    "SaaS video production",
    "AI video ads",
    "2D animation videos",
    "3D product animation",
    "explainer videos",
    "brand videos",
    "D2C video production",
    "real estate video production",
    "industrial video production",
    "manufacturing videos",
    "video production Hyderabad",
    "product video production Hyderabad",
    "business video production Hyderabad",
  ],

  authors: [
    {
      name: "HipHipVideos",
      url: siteUrl,
    },
  ],

  creator: "HipHipVideos",
  publisher: "HipHipVideos",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "HipHipVideos",

    title: "HipHipVideos | Product & Business Video Production",

    description:
      "Professional product and business video production for brands, startups and companies. From AI video ads and product animations to corporate and commercial videos.",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "HipHipVideos - Product & Business Video Production",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "HipHipVideos | Product & Business Video Production",

    description:
      "Professional product and business videos for brands, startups and companies.",

    images: ["/og-image.jpg"],
  },

  verification: {
    // Google Search Console HTML file verification:
    // public/googlec2c465a4409126ab.html
  },
};

export default function RootLayout({ children }) {
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "VideoProductionCompany",

    "@id": `${siteUrl}/#business`,

    name: "HipHipVideos",

    url: siteUrl,

    logo: `${siteUrl}/logo.png`,

    image: `${siteUrl}/og-image.jpg`,

    description:
      "HipHipVideos specializes in product and business video production, creating commercial videos, corporate films, product advertisements, SaaS videos, AI video ads, animations and brand storytelling.",

    telephone: "+916301022795",

    email: "info@hiphipvideos.com",

    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Sattva Magnus Commercial Building, Shaikpet, Jubilee Hills",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500008",
      addressCountry: "IN",
    },

    areaServed: [
      {
        "@type": "City",
        name: "Hyderabad",
      },
      {
        "@type": "State",
        name: "Telangana",
      },
      {
        "@type": "Country",
        name: "India",
      },
    ],

    serviceType: [
      "Product Video Production",
      "Business Video Production",
      "Commercial Video Production",
      "Corporate Video Production",
      "AI Video Ads",
      "2D Animation Videos",
      "3D Product Animation",
      "Explainer Videos",
      "SaaS Video Production",
      "Pitch Video Production",
      "Franchise Video Production",
      "Fashion Video Production",
      "D2C Brand Video Production",
      "Real Estate Video Production",
      "Electronics & Gadget Video Production",
      "Industrial & Manufacturing Video Production",
    ],
  };

  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-white`}>
        {/* GOOGLE ANALYTICS 4 */}

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-6TK4Y60WKR"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];

            window.gtag = function() {
              window.dataLayer.push(arguments);
            };

            window.gtag('js', new Date());

            window.gtag('config', 'G-6TK4Y60WKR');
          `}
        </Script>

        {/* BUSINESS SCHEMA */}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessSchema),
          }}
        />

        {/* WEBSITE */}

        <FloatingContactButtons />

        <Navbar />

        <main className="pt-28">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
