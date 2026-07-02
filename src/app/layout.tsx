import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuickBookButton from "@/components/QuickBookButton";

const heading = Fraunces({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CapeBound | Airport Shuttle & Western Cape Touring",
  description:
    "Reliable Cape Town airport shuttle transfers and unforgettable Western Cape touring — Winelands, Cape Peninsula, Garden Route, Hermanus whale watching and more. Book your transfer or plan your trip today.",
  keywords:
    "Cape Town airport shuttle, airport transfer Cape Town, Western Cape tours, Winelands tour, Cape Peninsula tour, Garden Route tour, Hermanus whale watching, Robben Island transfer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-sand text-ink font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <QuickBookButton />
      </body>
    </html>
  );
}
