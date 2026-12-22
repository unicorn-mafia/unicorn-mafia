import type { Metadata } from "next";
import localFont from "next/font/local";
import { Figtree, Press_Start_2P } from "next/font/google";
import "./globals.css";
import Navbar from "./_components/navbar/navbar";
import Footer from "./_components/footer/footer";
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
  // Without this, Safari adds fake bold on top of the bold file
  weight: "700",
  display: "swap",
  variable: "--font-title",
});

const figtree = Figtree({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-read",
});

// Press Start 2P — still used by the team deck cards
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

/** Blur then re-sharpen the alpha channel: rounds pixel corners, keeps steps. */
function BitRoundFilters() {
  const filters = [
    { id: "bit-round-l", blur: 1.3, gain: 6, cut: -2.5 },
    { id: "bit-round-m", blur: 0.7, gain: 4, cut: -1.6 },
  ];
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      {filters.map(({ id, blur, gain, cut }) => (
        <filter
          key={id}
          id={id}
          x="-2%"
          y="-40%"
          width="104%"
          height="180%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation={blur} />
          <feColorMatrix
            values={`1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 ${gain} ${cut}`}
          />
        </filter>
      ))}
    </svg>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ppNeueBit.variable} ${ppNeueMontrealMono.variable} ${pressStart2P.variable} ${figtree.variable}`}
    >
      <body className="min-h-screen bg-white text-black antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={organizationLd}
        />
        <BitRoundFilters />
        <TerminalEasterEgg />
        <Navbar />
        {/* isolate keeps page z-indexes (the map uses 1000) under the menu */}
        <main className="relative isolate mx-auto min-h-[calc(100vh-10rem)] max-w-[1440px] overflow-x-clip">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
