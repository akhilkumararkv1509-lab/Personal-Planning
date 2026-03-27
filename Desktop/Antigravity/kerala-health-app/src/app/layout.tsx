import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AntiGravitySpace } from "@/components/AntiGravitySpace";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kerala Health Anti-Gravity",
  description: "Interactive health metric and diet plan app with modern physics UI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-screen w-full flex flex-col items-center">
        <AntiGravitySpace className="min-h-screen">
          {children}
        </AntiGravitySpace>
      </body>
    </html>
  );
}
