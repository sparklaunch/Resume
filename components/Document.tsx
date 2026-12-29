import "@/app/globals.css";

// 검색 엔진은 언어 링크에 전체 주소를 요구합니다. 배포 도메인이 바뀌면 여기를 고치세요.
const SITE = "https://resume-virid-tau.vercel.app";

// 두 언어의 루트 레이아웃이 함께 쓰는 <html> 뼈대
export default function Document({ lang, children }: { lang: string; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;500;600&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <link rel="alternate" hrefLang="ko" href={`${SITE}/`} />
        <link rel="alternate" hrefLang="en-US" href={`${SITE}/en`} />
      </head>
      <body>{children}</body>
    </html>
  );
}
