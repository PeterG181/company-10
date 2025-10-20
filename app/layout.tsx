import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import Navbar from "../components/Navbar"; // <-- Navbar di-import di sini
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TechNova Company Profile",
  description: "Innovative technology solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Terapkan variabel font ke tag <html>
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <Navbar /> {/* <-- Navbar ditaruh di sini, di luar {children} */}
        {children}
      </body>
    </html>
  );
}