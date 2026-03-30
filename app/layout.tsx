import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Khizar Lodhi | Flutter & Full-Stack Developer",
  description:
    "Portfolio of Muhammad Khizar Lodhi — cross-platform Flutter developer building iOS, Android, Web & Desktop applications.",
  keywords: [
    "Khizar Lodhi",
    "Flutter Developer",
    "Full-Stack Developer",
    "Next.js Portfolio",
    "Cross-platform Development",
  ],
  openGraph: {
    title: "Khizar Lodhi | Flutter & Full-Stack Developer",
    description:
      "Portfolio of Muhammad Khizar Lodhi — cross-platform Flutter developer building iOS, Android, Web & Desktop applications.",
    type: "website",
    url: "https://khizarlodhi.dev",
    siteName: "Khizar Lodhi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Khizar Lodhi | Flutter & Full-Stack Developer",
    description:
      "Portfolio of Muhammad Khizar Lodhi — cross-platform Flutter developer building iOS, Android, Web & Desktop applications.",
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
    <html lang="en">
      <body className="antialiased">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
