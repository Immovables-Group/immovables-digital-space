import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContactMenu from "@/components/FloatingContactMenu";
import ScrollProgress from "@/components/ScrollProgress";
import ExitIntentPopup from "@/components/ExitIntentPopup";
import MotionProvider from "@/components/ids/MotionProvider";
import { siteUrl } from "@/lib/ids/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Immovables Digital Space | Intelligence That Transforms Business",
    template: "%s | Immovables Digital Space",
  },
  description: "IDS helps organisations transform operations through AI, intelligent automation, custom software, enterprise systems and digital infrastructure.",
  keywords: "AI automation, intelligent automation, AI employees, ERP, enterprise software, custom software, digital transformation, web development, digital marketing, Nigeria, Africa",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Immovables Digital Space | Intelligence That Transforms Business",
    description: "AI, intelligent automation, custom software and digital infrastructure for businesses that want to operate better.",
    type: "website",
    siteName: "Immovables Digital Space",
    locale: "en_NG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <MotionProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-[#0A2540]">
            Skip to content
          </a>
          <ScrollProgress />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          {/* Room for the fixed mobile bottom navigation */}
          <div className="h-20 bg-[#071B2F] lg:hidden" aria-hidden="true" />
          <FloatingContactMenu />
          <ExitIntentPopup />
        </MotionProvider>
      </body>
    </html>
  );
}
