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
      className={`antialiased selection:bg-orange-500/20 selection:text-orange-900 dark:selection:bg-orange-400/25 dark:selection:text-orange-100 ${fontBody.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('portfolio-theme');var isDark=t==='dark';document.documentElement.classList.toggle('dark',isDark);var m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=isDark?'dark':'light';}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
