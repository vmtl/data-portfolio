import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import PortfolioAnalytics from "./portfolio-analytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://data-portfolio-blush.vercel.app"),
  title: "Eric Williams | Data Analytics & Engineering",
  description: "From raw data to operational intelligence. Explore Eric Williams's data engineering, analytics and business intelligence portfolio.",
  applicationName: "Eric Williams Portfolio",
  authors: [{ name: "Eric Williams" }],
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}<PortfolioAnalytics /></body>
    </html>
  );
}
