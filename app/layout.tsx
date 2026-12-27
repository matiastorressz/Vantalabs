import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VantaLabs — Web Development & AI Agency",
  description:
    "VantaLabs is a web development and AI agency building modern websites, custom software, scalable web applications, and intelligent automation.",
  icons: {
    icon: [
      { url: "/vantalabs-icon.png", type: "image/png", sizes: "512x512" },
      { url: "/vantalabs-favicon.ico", type: "image/x-icon", sizes: "32x32" },
    ],
    shortcut: "/vantalabs-favicon.ico",
    apple: "/vantalabs-apple-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0F1020]">
        {children}
      </body>
    </html>
  );
}
