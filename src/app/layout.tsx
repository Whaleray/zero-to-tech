import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Whaleray — Personal Homepage",
  description:
    "Whaleray 的个人主页：记录 AI / 计算机视觉小项目尝试与课程学习笔记。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="dark">
      <body className="min-h-screen antialiased selection:bg-sky-400/30 selection:text-sky-100">
        {children}
      </body>
    </html>
  );
}
