import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { VoterProvider } from "../context/VoterContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Decentralized Voting System",
  description: "Daulat Hussain Architecture Voting dApp",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0b14] text-white min-h-screen`}>
        <VoterProvider>
          <div className="flex">
            <Sidebar />
            <div className="flex-1">
              <Navbar />
              <main className="p-8">
                {children}
              </main>
            </div>
          </div>
        </VoterProvider>
      </body>
    </html>
  );
}

