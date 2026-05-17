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
  title: "Prism Interiors | Interior Designer Mumbai | Home Interior Design Pune",
  description:
    "Award-winning interior design studio. Residential & commercial spaces. Modular kitchens, living rooms, offices. ₹500/sqft design fee. Free consultation.",
  keywords:
    "interior designer Mumbai, home interior design Pune, modular kitchen Ahmedabad, office interior design, residential interior decorator, 3D interior design",
  other: {
    "geo.region": "IN-MH",
    "geo.placename": "Mumbai, Maharashtra, India",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
