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
    default: "HipHipVideos | AI Video Creation Company",
    template: "%s | HipHipVideos",
  },

  description:
    "HipHipVideos is an AI video creation company in Hyderabad, India. Product ads, demos and explainers made with AI and animation, without a shoot.",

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

    title: "HipHipVideos | AI Video Creation Company",

    description:
      "Product ads, demos and explainers made with AI and animation, without a shoot.",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "HipHipVideos, AI video creation company",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "HipHipVideos | AI Video Creation Company",

    description:
      "Product ads, demos and explainers made with AI and animation, without a shoot.",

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
    "@type": "ProfessionalService",

    "@id": `${siteUrl}/#business`,

    name: "HipHipVideos",

    url: siteUrl,

    logo: `${siteUrl}/hiphiplogo.svg`,

    image: `${siteUrl}/og-image.jpg`,

    description:
      "AI video creation company in Hyderabad, India. Product ads, demos and explainers made on screen with AI and animation.",

    sameAs: ["https://www.youtube.com/@HipHipVideosOfficial"],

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
      "AI Video Creation",
      "Product Ads",
      "Product Demo Videos",
      "App and SaaS Videos",
      "Real Estate Videos",
      "Franchise Videos",
      "Pitch Videos",
      "Business Explainer Videos",
      "2D and 3D Animation",
      "Motion Graphics",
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
