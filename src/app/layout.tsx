import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Goff Dev — Full Stack Developer",
  description:
    "Personal portfolio of Firdaus (Goff Dev) — Full Stack Developer specializing in Next.js, Laravel, and building beautiful, fast web applications.",
  keywords: ["full stack developer", "Next.js", "Laravel", "PHP", "portfolio", "Goff Dev"],
  authors: [{ name: "Firdaus", url: "https://goffdev.vercel.app" }],
  openGraph: {
    title: "Goff Dev — Full Stack Developer",
    description:
      "Personal portfolio of Firdaus (Goff Dev) — Full Stack Developer specializing in Next.js, Laravel, and building beautiful, fast web applications.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
