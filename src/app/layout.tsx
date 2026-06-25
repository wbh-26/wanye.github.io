import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const antipodeTitle = localFont({
  src: "./fonts/antipode-title.ttf",
  variable: "--font-antipode-title",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  title: "对跖点",
  description: "一个连续的文字空间。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${geistSans.variable} ${geistMono.variable} ${antipodeTitle.variable}`}>
      <body>{children}</body>
    </html>
  );
}
