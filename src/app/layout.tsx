import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { ModalProvider } from "@/context/ModalContext";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Mehbubur Rahman Laskar",
    template: "%s — Mehbubur Rahman Laskar",
  },
  description:
    "Network Marketing Leader since 2000. Full-Time Crypto Trader since 2023. Educator, mentor, and community builder helping people understand digital finance with clarity and honesty.",
  keywords: [
    "Mehbubur Rahman Laskar",
    "cryptocurrency educator",
    "crypto trader",
    "network marketing leader",
    "digital finance mentor",
    "AIPF Finance",
    "blockchain education",
    "cryptocurrency consultation",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Mehbubur Rahman Laskar",
    description:
      "Over two decades of leadership. Now building digital finance literacy.",
    siteName: "Mehbubur Rahman Laskar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mehbubur Rahman Laskar",
    description: "Over two decades of leadership. Now building digital finance literacy.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <ModalProvider>{children}</ModalProvider>
      </body>
    </html>
  );
}
