import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: "BrewGenX — Specialty Coffee House",
  description:
    "Good days begin with great coffee. Single-origin espresso, slow filters and fresh pastries, roasted and brewed in-house.",
  openGraph: {
    title: "BrewGenX — Specialty Coffee House",
    description: "Slow down. Take a sip. Experience coffee differently.",
    type: "website",
    images: [`${base}/images/menu-latte-1600.webp`],
  },
};

export const viewport: Viewport = {
  themeColor: "#17100d",
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before first paint: flags that motion is allowed so intro elements
 * start hidden (no flash). Reduced-motion and no-JS visitors see
 * everything immediately.
 */
const motionFlag = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion-ok')}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
