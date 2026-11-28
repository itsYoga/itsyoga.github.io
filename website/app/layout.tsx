import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import EasterEggs from "@/components/EasterEggs";
import { THEME_SCRIPT } from "@/components/ThemeToggle";

// LINE Seed Sans - clean, modern font
const lineSeedSans = localFont({
  src: [
    {
      path: "../public/fonts/line-seed-sans-thin.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "../public/fonts/line-seed-sans-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/line-seed-sans-bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/line-seed-sans-extrabold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/fonts/line-seed-sans-heavy.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-line-seed",
  display: "swap",
});

// Virgil, Excalidraw's hand-drawn face (OFL), inside the sketch diagrams only;
// everything else is LINE Seed.
const virgil = localFont({
  src: "../public/fonts/virgil.woff2",
  variable: "--font-virgil",
  display: "swap",
});

const siteUrl = "https://yujialiang.com";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "YuJia Liang",
  url: siteUrl,
  jobTitle: "AI & Systems Engineer",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "National Taiwan Ocean University",
  },
  award: "Apple WWDC26 Swift Student Challenge Winner",
  sameAs: [
    "https://github.com/itsYoga",
    "https://www.linkedin.com/in/yujia-liang-77ab022a7/",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "YuJia Liang",
    template: "%s | YuJia Liang",
  },
  description: "AI Engineer & Full-Stack Developer building intelligent systems across web, mobile, and macOS — and capturing the world through photography.",
  keywords: ["AI Engineer", "Full-Stack Developer", "Machine Learning", "React", "TypeScript", "Python", "Swift", "Photography"],
  authors: [{ name: "YuJia Liang" }],
  creator: "YuJia Liang",
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/icon.png", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "YuJia Liang",
    title: "YuJia Liang | AI Engineer & Full-Stack Developer",
    description: "Building intelligent systems across web, mobile, and macOS.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "YuJia Liang - AI Engineer & Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "YuJia Liang | AI Engineer & Full-Stack Developer",
    description: "Building intelligent systems across web, mobile, and macOS.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f9fb" },
    { media: "(prefers-color-scheme: dark)", color: "#060c14" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className={`${lineSeedSans.variable} ${virgil.variable} antialiased`} style={{ fontFamily: "var(--font-line-seed), system-ui, sans-serif" }}>
        <Navigation />
        <div className="pt-11">
          {children}
        </div>
        <Footer />
        <CommandPalette />
        <EasterEggs />
      </body>
    </html>
  );
}
