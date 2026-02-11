import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "BNC Analytics - Shareholder Registry",
    template: "%s | BNC Analytics",
  },
  description:
    "Public read-only BNC shareholder registry and transfer instructions viewer.",
  openGraph: {
    title: "BNC Analytics - Shareholder Registry",
    description:
      "Public read-only BNC shareholder registry and transfer instructions viewer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
