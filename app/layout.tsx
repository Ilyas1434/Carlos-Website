import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Primary Meta Tags
  title: {
    default: "Amaro's Roofing Services | Expert Roofing Contractor | Chicago IL",
    template: "%s | Amaro's Roofing Services"
  },
  description: "Amaro's Roofing Services provides professional roof installation, repair, and replacement in Chicago, IL. Licensed & insured roofing contractor with 5-star Google rating. Free estimates. Call (708) 516-9180.",
  keywords: [
    "roofing contractor Chicago",
    "roof repair Chicago IL",
    "roof replacement Chicago",
    "roofing company Chicago",
    "residential roofing Chicago",
    "commercial roofing Chicago",
    "storm damage roof repair",
    "emergency roof repair",
    "shingle roof installation",
    "flat roof repair",
    "roof inspection Chicago",
    "licensed roofer Chicago",
    "Amaro's Roofing Services",
    "Chicago roofer",
    "South Side roofing",
    "West Side roofing",
    "Cook County roofing",
    "free roofing estimate Chicago",
    "best roofer Chicago",
    "affordable roofing Chicago"
  ],
  
  // Author and Publisher
  authors: [{ name: "Amaro's Roofing Services" }],
  creator: "Amaro's Roofing Services",
  publisher: "Amaro's Roofing Services",
  
  // Robots
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  
  // Open Graph
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.amarosroofing.com",
    siteName: "Amaro's Roofing Services",
    title: "Amaro's Roofing Services | Expert Roofing Contractor Chicago IL",
    description: "Professional roof installation, repair & replacement in Chicago. Licensed & insured. 5-star Google rating. Free estimates. Call (708) 516-9180.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Amaro's Roofing Services - Professional Roofing in Chicago",
      },
    ],
  },
  
  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Amaro's Roofing Services | Chicago Roofing Contractor",
    description: "Expert roof installation, repair & replacement in Chicago. Licensed & insured. Free estimates!",
    images: ["/og-image.jpg"],
  },
  
  // Category
  category: "Home Services",
  
  // Other
  alternates: {
    canonical: "https://www.amarosroofing.com",
  },
  
  // Format Detection
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
};

// JSON-LD Structured Data
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RoofingContractor",
      "@id": "https://www.amarosroofing.com/#business",
      "name": "Amaro's Roofing Services",
      "description": "Professional roofing contractor providing roof installation, repair, and replacement services in Chicago, IL. Licensed & insured with 5-star Google rating.",
      "url": "https://www.amarosroofing.com",
      "telephone": "+1-708-516-9180",
      "foundingDate": "2009",
      "founder": {
        "@type": "Person",
        "name": "Carlos",
        "jobTitle": "Owner & Expert Roofing Contractor"
      },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "3802 W 68th Pl",
        "addressLocality": "Chicago",
        "addressRegion": "IL",
        "postalCode": "60629",
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "41.7689",
        "longitude": "-87.7158"
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Chicago",
          "containedInPlace": {
            "@type": "State",
            "name": "Illinois"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Cook County, Illinois"
        }
      ],
      "priceRange": "$$",
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "07:00",
        "closes": "19:00"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5.0",
        "reviewCount": "50",
        "bestRating": "5",
        "worstRating": "1"
      },
      "sameAs": [],
      "knowsAbout": [
        "Roof Installation",
        "Roof Repair",
        "Roof Replacement",
        "Storm Damage Repair",
        "Shingle Roofing",
        "Flat Roofing",
        "Metal Roofing",
        "Roof Inspection",
        "Emergency Roof Repair"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.amarosroofing.com/#website",
      "url": "https://www.amarosroofing.com",
      "name": "Amaro's Roofing Services",
      "description": "Professional Roofing Services in Chicago",
      "publisher": {
        "@id": "https://www.amarosroofing.com/#business"
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.amarosroofing.com/#service",
      "name": "Roofing Services",
      "provider": {
        "@id": "https://www.amarosroofing.com/#business"
      },
      "serviceType": [
        "Roof Installation",
        "Roof Repair",
        "Roof Replacement",
        "Storm Damage Repair",
        "Roof Inspection",
        "Emergency Roofing"
      ],
      "areaServed": {
        "@type": "City",
        "name": "Chicago",
        "containedInPlace": {
          "@type": "State",
          "name": "Illinois"
        }
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="canonical" href="https://www.amarosroofing.com" />
        <meta name="geo.region" content="US-IL" />
        <meta name="geo.placename" content="Chicago" />
        <meta name="ICBM" content="41.7689, -87.7158" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
