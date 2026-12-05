import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bhavanand Jupalli | AI/ML Engineer & Founder",
  description: "Bhavanand (Nandu) Jupalli builds AI agents, distributed ML systems, and physical-to-digital products in the San Francisco Bay Area.",
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}