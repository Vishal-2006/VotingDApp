"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { VoterProvider, useVoterContext } from "../context/VoterContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import LandingPage from "../components/LandingPage";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

function AppLayout({ children }: { children: React.ReactNode }) {
  const { currentAccount } = useVoterContext();

  if (!currentAccount) {
    return <LandingPage />;
  }

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0b14] text-white min-h-screen`}>
        <VoterProvider>
          <AppLayout>{children}</AppLayout>
        </VoterProvider>
      </body>
    </html>
  );
}

