import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "你最适合住哪国？| AI 国家匹配测试",
  description: "8道题，AI深度分析，找到真正适合你的国家。测试你的气候偏好、生活方式、文化倾向，获取专属报告。",
  openGraph: {
    title: "你最适合住哪国？| AI 国家匹配测试",
    description: "8道题，AI深度分析，找到真正适合你的国家",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
