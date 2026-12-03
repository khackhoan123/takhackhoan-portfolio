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
  title: "Ta Khac Khoan — Full-Stack & Frontend Software Engineer",
  description:
    "Personal portfolio of Ta Khac Khoan — Full-Stack & Frontend Software Engineer specializing in TypeScript, React, Next.js, Tailwind CSS, Java Spring Boot, .NET 8, automated testing, and AI integration.",
  keywords: [
    "Ta Khac Khoan",
    "Tạ Khắc Khoan",
    "Full-Stack Software Engineer",
    "Frontend Software Engineer",
    "Korean BrSE",
    "Next.js",
    "React",
    "TypeScript",
    ".NET 8",
    "Spring Boot",
    "Playwright",
    "Portfolio",
  ],
  authors: [{ name: "Ta Khac Khoan", url: "https://github.com/khackhoan123" }],
  creator: "Ta Khac Khoan",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["vi_VN"],
    url: "/",
    title: "Ta Khac Khoan — Full-Stack & Frontend Software Engineer",
    description:
      "Full-Stack & Frontend Software Engineer specializing in TypeScript, React, Next.js, Java Spring Boot, .NET 8, automated testing (Playwright, xUnit), and AI integration.",
    siteName: "Ta Khac Khoan — Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ta Khac Khoan — Full-Stack & Frontend Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ta Khac Khoan — Full-Stack & Frontend Software Engineer",
    description:
      "Full-Stack & Frontend Software Engineer specializing in TypeScript, React, Next.js, Java Spring Boot, .NET 8, automated testing, and AI integration.",
    images: ["/og-image.png"],
    creator: "@khackhoan123",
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
