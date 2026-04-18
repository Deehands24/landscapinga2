import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from "@/components/Analytics";
import { OrganizationStructuredData } from "@/components/StructuredData";
import { CookieConsent } from "@/components/CookieConsent";
import { WebVitals } from "@/components/WebVitals";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://landscapinga2.com'),
  title: {
    default: "LandscapingA2 - Ann Arbor's Premier Landscaping Directory",
    template: "%s | LandscapingA2"
  },
  description: "Find trusted, professional landscaping contractors in Ann Arbor, MI. Browse verified landscapers for residential, commercial, interior, and exterior projects.",
  keywords: ['landscaping contractors Ann Arbor', 'Ann Arbor landscapers', 'residential landscaping', 'commercial landscaping', 'interior landscaping', 'exterior landscaping', 'house landscapers Ann Arbor MI'],
  authors: [{ name: 'LandscapingA2' }],
  creator: 'LandscapingA2',
  publisher: 'LandscapingA2',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://landscapinga2.com',
    siteName: 'LandscapingA2',
    title: "LandscapingA2 - Ann Arbor's Premier Landscaping Directory",
    description: "Find trusted, professional landscaping contractors in Ann Arbor, MI. Browse verified landscapers for residential, commercial, interior, and exterior projects.",
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'LandscapingA2 - Ann Arbor Landscaping Directory',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "LandscapingA2 - Ann Arbor's Premier Landscaping Directory",
    description: "Find trusted, professional landscaping contractors in Ann Arbor, MI.",
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

// REPLACE WITH YOUR GOOGLE ANALYTICS ID
// Get it from: https://analytics.google.com
// Looks like: G-XXXXXXXXXX
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || '';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <OrganizationStructuredData />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4341828445568626" crossOrigin="anonymous"></script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {GA_MEASUREMENT_ID && <GoogleAnalytics measurementId={GA_MEASUREMENT_ID} />}
        <WebVitals />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
