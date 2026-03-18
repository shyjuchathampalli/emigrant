import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { DemoProvider } from "@/context/DemoContext";
import CalendlyDrawer from "@/components/CalendlyDrawer";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "eMigrant",
  description: "UKVI Sponsor Compliance Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (

    <html lang="en">

      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>

        <DemoProvider>

          {/* Navbar */}

          <Navbar />

          {/* Page Content */}

          <main>
            {children}
          </main>

          {/* Footer */}

          <Footer />

          {/* Calendly */}

          <CalendlyDrawer />

        </DemoProvider>

      </body>

    </html>
  );
}