import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "김진욱 | 풀스택 개발자",
  description:
    "책임감 있게 코드를 쓰는 풀스택 개발자 김진욱의 이력서. React, TypeScript, Flutter, Java, Python 경험과 교육·자격 이력.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;500;600&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
