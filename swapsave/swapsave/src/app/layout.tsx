import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SwapSave | Premium Coupon Trading",
  description: "Turn unused coupons into real savings with SwapSave's luxury trading platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} antialiased bg-background text-foreground selection:bg-primary/30 selection:text-primary`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
