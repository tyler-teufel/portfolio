import type { Metadata } from "next";
import "./globals.css";
import { Barlow, Barlow_Condensed } from "next/font/google";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-barlow",
});

const barlow_condensed = Barlow_Condensed({
  weight: ["600", "700"],
  variable: "--font-barlow-condensed"
});

export const metadata: Metadata = {
  title: "Tyler Teufel Portfolio",
  description: "The WIP portfolio website of Tyler Teufel!",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${barlow.variable} ${barlow_condensed.variable}`}>
      <body>{children}</body>
    </html>
  );
}
