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
  metadataBase: new URL("https://takhackhoan-portfolio.vercel.app"),
  title: "Ta Khac Khoan — Full-Stack Software Engineer",
  description:
    "Personal portfolio of Ta Khac Khoan — Full-Stack Software Engineer specializing in TypeScript, React, Next.js, Java Spring Boot, .NET 8, Applied AI (RAG, Hybrid Search, Evals), and automated testing.",
  keywords: [
    "Ta Khac Khoan",
    "Tạ Khắc Khoan",
    "Full-Stack Software Engineer",
    "Applied AI Engineer",
    "RAG",
    "Hybrid Search",
    "AI Evals",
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
      "Full-Stack Software Engineer specializing in TypeScript, React, Next.js, Java Spring Boot, .NET 8, Applied AI (RAG, Hybrid Search, Evals), and automated testing.",
    siteName: "Ta Khac Khoan — Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ta Khac Khoan — Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer specializing in TypeScript, React, Next.js, Java Spring Boot, .NET 8, Applied AI (RAG, Hybrid Search, Evals), and automated testing.",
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
