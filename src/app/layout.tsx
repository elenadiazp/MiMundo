
import type { Metadata } from "next";
import { Manrope, Geist_Mono, Fontdiner_Swanky } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fontdiner = Fontdiner_Swanky({
  variable: "--font-fontdiner",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Mi Mundo",
  description: "Un mundo para experimentar, crear y dar vida a ideas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${manrope.variable} ${geistMono.variable} ${fontdiner.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
