import "@/app/globals.css";
import React from "react";

// 검색 엔진은 언어 링크에 전체 주소를 요구합니다. 배포 도메인이 바뀌면 여기를 고치세요.
const SITE = "https://resume-virid-tau.vercel.app";

// 두 언어의 루트 레이아웃이 함께 쓰는 <html> 뼈대
export default function Document({language, children}: { language: string; children: React.ReactNode }) {
    return (
        <html lang={language}>
        <head>
            <link rel="preconnect" href="https://fonts.googleapis.com"/>
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin=""/>
            <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin=""/>
            <link
                rel="stylesheet"
                href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;500;600&display=swap"
            />
            <link
                rel="stylesheet"
                href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
            />
            <link rel="alternate" hrefLang="ko" href={`${SITE}/`}/>
            <link rel="alternate" hrefLang="en-US" href={`${SITE}/en`}/>
            <title>Résumé</title>
        </head>
        <body>
        {children}
        {/* 글자를 한 자씩 보여 주는 효과. 첫 화면이 그려지기 전에 실행되도록 defer 없이 본문 뒤에 둡니다 */}
        <script src="/typing.js"/>
        <script src="/reveal.js"/>
        </body>
        </html>
    );
}
