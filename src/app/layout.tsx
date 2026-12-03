import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { LanguageProvider } from "@/i18n/LanguageContext";
import "./globals.css";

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
    "Personal portfolio of Ta Khac Khoan — Full-Stack Software Engineer specializing in TypeScript, React, Next.js, Tailwind CSS, Java Spring Boot, .NET 8, automated testing, and AI integration.",
  keywords: [
    "Ta Khac Khoan",
    "Tạ Khắc Khoan",
    "Full-Stack Software Engineer",
    "Software Engineer",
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
    title: "Ta Khac Khoan — Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer specializing in TypeScript, React, Next.js, Java Spring Boot, .NET 8, automated testing (Playwright, xUnit), and AI integration.",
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
      "Full-Stack Software Engineer specializing in TypeScript, React, Next.js, Java Spring Boot, .NET 8, automated testing, and AI integration.",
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
      className={`dark antialiased selection:bg-white/20 selection:text-zinc-100 ${fontBody.variable}`}
    >
      <body className="min-h-screen bg-[#06060A] text-zinc-100 font-sans">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
