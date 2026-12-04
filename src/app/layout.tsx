import type { Metadata } from "next";
import localFont from "next/font/local";
import { Press_Start_2P } from "next/font/google";
import "./globals.css";
import Navbar from "./_components/navbar/navbar";
import GallopingHorseFrame from "./_components/horse/galloping-horse-frame";
import PreloaderWrapper from "./_components/preloader/preloader-wrapper";
import TerminalEasterEgg from "./_components/terminal/terminal-easter-egg";
import { Analytics } from "@vercel/analytics/next";
import {
  SITE_NAME,
  SITE_URL,
  SOCIAL_IMAGE,
  SAME_AS,
  X_HANDLE,
  jsonLd,
} from "./_lib/seo";

const ppNeueBit = localFont({
  src: "../../public/fonts/PPNeueBit-Bold.otf",
  display: "swap",
  variable: "--font-title",
});

// Press Start 2P — used for deck cards, stats bar, and any retro pixel UI
const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-deck-pixel",
});

const ppNeueMontrealMono = localFont({
  src: [
    {
      path: "../../public/fonts/PPNeueMontrealMono-Thin.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/PPNeueMontrealMono-Book.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/PPNeueMontrealMono-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/PPNeueMontrealMono-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/PPNeueMontrealMono-RegularItalic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/fonts/PPNeueMontrealMono-BoldItalic.otf",
      weight: "700",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Unicorn Mafia | London's Developer Community",
    template: "%s | Unicorn Mafia",
  },
  description:
    "Unicorn Mafia is a community of 1,000+ developers and founders in London. Our members have 500+ hackathon wins and have built 30+ companies.",
  applicationName: SITE_NAME,
  keywords: [
    "developer community London",
    "London hackathons",
    "London tech community",
    "AI builders London",
    "startup founders",
    "software engineers",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Unicorn Mafia | London's Developer Community",
    description:
      "A community of 1,000+ developers and founders in London. Our members have 500+ hackathon wins and have built 30+ companies.",
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [SOCIAL_IMAGE],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Unicorn Mafia | London's Developer Community",
    description:
      "A community of 1,000+ developers and founders in London. Our members have 500+ hackathon wins and have built 30+ companies.",
    site: X_HANDLE,
    images: [SOCIAL_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

const organizationLd = jsonLd({
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/um-logo.svg`,
      description:
        "A community of 1,000+ developers and founders in London that runs hackathons, demo nights and events.",
      areaServed: { "@type": "City", name: "London" },
      sameAs: SAME_AS,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-GB",
    },
  ],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ppNeueBit.variable} ${ppNeueMontrealMono.variable} ${pressStart2P.variable}`}
    >
      <body className="antialiased bg-gray-300 min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={organizationLd}
        />
        <TerminalEasterEgg />
        <PreloaderWrapper>
          {/* Animated horse background */}
          <GallopingHorseFrame />

          {/* Header box */}
          <header className="relative z-10 mx-8 md:mx-20 lg:mx-32 mt-4 md:mt-6 lg:mt-8 bg-white">
            <Navbar />
          </header>

          {/* Main content box - gap created by mt-2 md:mt-3 lg:mt-4 */}
          <main className="relative z-10 mx-8 md:mx-20 lg:mx-32 mt-2 md:mt-3 lg:mt-4 mb-4 md:mb-6 lg:mb-8 bg-white min-h-[calc(100vh-10rem)] border border-black overflow-hidden">
            {children}
          </main>
        </PreloaderWrapper>
        <Analytics />
      </body>
    </html>
  );
}
