import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Zahra M. Saleem — Multidisciplinary Creator",
  description:
    "Personal portfolio of Zahra M. Saleem, a 17-year-old multidisciplinary creator from Pakistan. Design, code, and visual storytelling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} h-full scroll-smooth`}
      data-theme="inkpaper"
    >
      <body className="font-sans min-h-full flex flex-col bg-base-100 text-base-content antialiased">
        {children}
      </body>
    </html>
  );
}
