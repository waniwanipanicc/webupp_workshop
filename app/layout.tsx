import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "演奏メモ SNS - 演奏の思い出や感想をシェアしよう",
  description: "今日演奏した曲やその感想、練習の気づきを記録して共有するSNSです。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        {children}
      </body>
    </html>
  );
}
