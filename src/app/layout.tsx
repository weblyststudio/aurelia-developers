import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Aurelia Developers & Estate | Luxury Plots & Villas in Lahore, Islamabad & Bahawalpur",
  description:
    "Premier living and high-yield real estate investments across Lahore, Islamabad & Bahawalpur. 5, 10 Marla & 1 Kanal plots on 4-year easy installments. Overseas Pakistanis desk.",
  openGraph: {
    title: "Aurelia Developers & Estate",
    description:
      "Now booking Phase II — 5, 10 Marla & 1 Kanal plots on 4-year installment plans.",
    type: "website",
    url: "/",
    locale: "en_PK",
    siteName: "Aurelia Developers & Estate",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurelia Developers & Estate",
    description:
      "Now booking Phase II — 5, 10 Marla & 1 Kanal plots on 4-year installment plans.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0D12",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${manrope.variable} antialiased`}
    >
      <body className="min-h-full bg-obsidian text-ivory">{children}</body>
    </html>
  );
}
