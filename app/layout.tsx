
import { Plus_Jakarta_Sans } from "next/font/google";
import { Suspense } from "react";
import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";

import Navbar from "../src/components/Navbar";
import Footer from "../src/components/Footer";
import SiteChrome from "../src/components/SiteChrome";
import { SITE_CONFIG } from "../src/lib/seo";

import "./globals.css";


/* ========================================
   FONT CONFIGURATION
======================================== */

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});


/* ========================================
   GLOBAL METADATA
======================================== */

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),

  title: {
    default: SITE_CONFIG.title,
    template: "%s | VLINK",
  },

  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.name,

  authors: [
    {
      name: SITE_CONFIG.author,
    },
  ],

  creator: SITE_CONFIG.author,
  publisher: SITE_CONFIG.name,

  /* SEARCH ENGINE */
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

  /* OPEN GRAPH */
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },

  /* TWITTER / X */
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: ["/opengraph-image"],
  },

  /* WEBSITE ICONS */
  icons: {
    icon: "/logos/vlink.svg",
  },

  /* WEB APP MANIFEST */
  manifest: "/manifest.webmanifest",
};

/* ========================================
   VIEWPORT CONFIGURATION
======================================== */

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: SITE_CONFIG.themeColor,
};


/* ========================================
   ROOT LAYOUT
======================================== */

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">

      <body
        className={`
          ${plusJakartaSans.variable}
          min-h-screen
          flex flex-col
          bg-background
          text-foreground
          antialiased
        `}
      >

        <Suspense fallback={null}>
          <SiteChrome>
            <Navbar />
          </SiteChrome>
        </Suspense>

        <main className="flex-1">
          {children}
        </main>

        <Suspense fallback={null}>
          <SiteChrome>
            <Footer />
          </SiteChrome>
        </Suspense>

      </body>

    </html>
  );
}
