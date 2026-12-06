import type { Metadata, Viewport } from "next";
import {
  Space_Grotesk,
  DM_Sans,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { siteConfig } from "@/data/portfolio";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F5F1E8",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Harish Prajapat — Full Stack Developer",
    template: "%s | Harish Prajapat",
  },
  description:
    "Full Stack Developer based in Mumbai, India. Computer Engineering graduate building and deploying responsive web applications, REST APIs, and AI-powered products end to end.",
  keywords: [
    "Harish Prajapat",
    "Full Stack Developer",
    "Software Developer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Google Gemini API",
    "Mumbai",
    "Developer Portfolio",
  ],
  authors: [{ name: "Harish Prajapat" }],
  creator: "Harish Prajapat",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    title: "Harish Prajapat — Full Stack Developer",
    description:
      "Full Stack Developer building responsive web applications, backend APIs, and AI-powered products end to end.",
    siteName: "Harish Prajapat",
    images: [
      {
        url: "/images/harish-profile.jpg",
        width: 1200,
        height: 1600,
        alt: "Harish Prajapat — Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harish Prajapat — Full Stack Developer",
    description:
      "Full Stack Developer building responsive web applications, backend APIs, and AI-powered products end to end.",
    images: ["/images/harish-profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#F5F1E8] text-[#171717] font-sans antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
