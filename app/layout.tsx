import type { Metadata } from "next";
import { Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-source",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
});

export const metadata: Metadata = {
  title: "Bwales Maritime & Defence Academy — SPI, NDA, Naval Academy & Merchant Navy",
  description:
    "Focused entrance preparation and physical-SSB readiness for SPI, GSPI, NDA, the Naval Academy, CME, AFMC, and the Merchant Navy in Chhatrapati Sambhajinagar.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sourceSans.variable} ${barlowCondensed.variable} h-full`}>
      <body className="min-h-full bg-page font-sans text-navy antialiased">
        <a className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-surface focus:px-3 focus:py-2" href="#top">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
