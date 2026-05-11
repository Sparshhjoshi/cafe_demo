import type { Metadata } from "next";
import { Geist, Geist_Mono, Lora } from "next/font/google";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PageEffects from "@/components/PageEffects";
import { ReservationProvider } from "@/context/ReservationContext";
import ReservationModal from "@/components/ReservationModal";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Ember & Oak | Premium Craft Coffee Experience",
    template: "%s | Ember & Oak",
  },
  description:
    "Discover the artisanal craft of specialty coffee at Ember & Oak — where every sip tells a story of origin, intention, and quiet luxury.",
  keywords: ["craft coffee", "specialty coffee", "artisanal café", "Ember & Oak", "premium coffee"],
  openGraph: {
    title: "Ember & Oak | Premium Craft Coffee Experience",
    description: "Where every sip tells a story.",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} ${lora.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        {/* Material Symbols */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#0e0c0b] text-[#e8e1df] overflow-x-hidden">
        <ReservationProvider>
          {/* Custom cursor */}
          <div className="custom-cursor" />
          <div className="custom-cursor-ring" />
          {/* Film grain overlay */}
          <div className="grain-overlay" />
          <PageEffects />
          <Navigation />
          <main className="flex-grow pt-20">{children}</main>
          <Footer />
          <ReservationModal />
        </ReservationProvider>
      </body>
    </html>
  );
}
