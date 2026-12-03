import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { LanguageProvider } from "@/i18n/LanguageContext";
import "./globals.css";

const fontHeading = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const fontBody = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "https://takhackhoan-portfolio.vercel.app")
  ),
  title: "Ta Khac Khoan — Full-Stack Software Engineer",
  description:
    "Personal portfolio of Ta Khac Khoan — Full-Stack Software Engineer & Korean BrSE (TOPIK 3). Specializing in .NET 8, Spring Boot, React, Next.js, React Native, and Multimodal AI.",
  keywords: [
    "Ta Khac Khoan",
    "Tạ Khắc Khoan",
    "Full-Stack Software Engineer",
    "Korean BrSE",
    "Next.js",
    "React",
    "TypeScript",
    ".NET 8",
    "Spring Boot",
    "Portfolio",
  ],
  authors: [{ name: "Ta Khac Khoan", url: "https://github.com/khackhoan0103" }],
  creator: "Ta Khac Khoan",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["vi_VN"],
    url: "/",
    title: "Ta Khac Khoan — Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer & Korean BrSE. Building scalable .NET / Spring Boot backends, React / Next.js web apps, React Native mobile features, and AI-powered systems.",
    siteName: "Ta Khac Khoan — Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ta Khac Khoan — Full-Stack Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ta Khac Khoan — Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer & Korean BrSE. Building scalable .NET / Spring Boot backends, React / Next.js web apps, and AI-powered systems.",
    images: ["/og-image.png"],
    creator: "@khackhoan0103",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark h-full antialiased selection:bg-amber-500/30 selection:text-amber-200 ${fontHeading.variable} ${fontBody.variable}`}
    >
      <body className="min-h-full bg-black text-[#e2e8f0] overflow-x-hidden font-sans">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
