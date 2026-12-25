import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "AnyTools - AI 工具、MCP 与 GitHub 热门资源",
    template: "%s | AnyTools",
  },
  description: "AnyTools 是面向开发者的中文 AI 工具与 GitHub 资源导航，收录 AI 工具、开发者工具、MCP、AI Skills、AI Agents 与 GitHub 热门专题。",
  keywords: [
    "AnyTools",
    "AI 工具",
    "AI 工具导航",
    "开发者工具",
    "MCP",
    "MCP Servers",
    "AI Skills",
    "AI Agents",
    "RAG",
    "浏览器自动化",
    "GitHub 热门",
    "GitHub 专题",
    "AI 编程",
    "效率工具",
  ],
  authors: [{ name: "Jack Wang", url: "https://blog.pagecleans.com" }],
  creator: "Jack Wang",
  publisher: "Jack Wang",
  metadataBase: new URL("https://anytools.pagecleans.com"),
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  alternates: {
    canonical: "https://anytools.pagecleans.com",
  },
  openGraph: {
    title: "AnyTools - AI 工具、MCP 与 GitHub 热门资源",
    description: "面向开发者的中文 AI 工具与 GitHub 资源导航：AI 工具、MCP、AI Skills、AI Agents、RAG 与浏览器自动化专题。",
    type: "website",
    locale: "zh_CN",
    url: "https://anytools.pagecleans.com",
    siteName: "AnyTools",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AnyTools - AI 工具、MCP 与 GitHub 热门资源",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AnyTools - AI 工具、MCP 与 GitHub 热门资源",
    description: "面向开发者的中文 AI 工具与 GitHub 资源导航：AI 工具、MCP、AI Skills、AI Agents、RAG 与浏览器自动化专题。",
    site: "@FairyZhang1214",
    creator: "@FairyZhang1214",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        {/* Google Analytics */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-LE2K0JPMSD"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-LE2K0JPMSD');
            `,
          }}
        />
        {/* Microsoft Clarity */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "wpzhir7gnl");
            `,
          }}
        />
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "AnyTools",
              "description": "面向开发者的中文 AI 工具与 GitHub 资源导航：AI 工具、MCP、AI Skills、AI Agents、RAG 与浏览器自动化专题。",
              "url": "https://anytools.pagecleans.com",
              "inLanguage": "zh-CN",
              "author": {
                "@type": "Person",
                "name": "Jack Wang",
                "url": "https://blog.pagecleans.com",
              },
            }),
          }}
        />
      </head>
      <body className={inter.className}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
