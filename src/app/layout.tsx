import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://landon.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Landon Whitlow — AI Developer & Software Engineer",
    template: "%s · Landon Whitlow",
  },
  description:
    "Portfolio of Landon Whitlow — aspiring AI Developer, Software Engineer, and Cybersecurity Professional. Python, AI automation, full-stack web, and security projects.",
  keywords: [
    "Landon Whitlow",
    "AI Developer",
    "Software Engineer",
    "Cybersecurity",
    "Python",
    "Machine Learning",
    "Portfolio",
  ],
  authors: [{ name: "Landon Whitlow" }],
  creator: "Landon Whitlow",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Landon Whitlow — AI Developer & Software Engineer",
    description:
      "AI automation, full-stack web, and cybersecurity projects by an aspiring AI engineer.",
    siteName: "Landon Whitlow",
  },
  twitter: {
    card: "summary_large_image",
    title: "Landon Whitlow — AI Developer & Software Engineer",
    description:
      "AI automation, full-stack web, and cybersecurity projects by an aspiring AI engineer.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#06070d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="grain">{children}</body>
    </html>
  );
}
