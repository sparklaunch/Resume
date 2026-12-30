"use client";

import {useRef} from "react";
import {type Language, languages} from "@/data/content";
import {useDismiss} from "@/components/useDismiss";

// 언어 목록. 헤더의 언어 메뉴와, 좁은 화면의 섹션 메뉴 안에서 함께 씁니다.
export function LanguageLinks({current, className, label}: { current: Language; className: string; label?: string }) {
    return (
        <ul className={className} aria-label={label}>
            {languages.map((item) => (
                <li key={item.language}>
                    <a
                        href={item.href}
                        hrefLang={item.languageTag}
                        lang={item.languageTag}
                        aria-current={item.language === current ? "page" : undefined}
                    >
                        {item.label}
                    </a>
                </li>
            ))}
        </ul>
    );
}

// 헤더의 언어 선택 메뉴
export default function LanguageSwitch({current, label}: { current: Language; label: string }) {
    const detailsReference = useRef<HTMLDetailsElement>(null);
    useDismiss(detailsReference);
    const active = languages.find((item) => item.language === current)!;

    return (
        <details className="drop language" ref={detailsReference}>
            <summary aria-label={`${label}: ${active.label}`}>
                <svg className="language-globe" viewBox="0 0 20 20" aria-hidden>
                    <circle cx="10" cy="10" r="7.5"/>
                    <path
                        d="M2.5 10h15M10 2.5c2.2 2.3 3.2 4.8 3.2 7.5s-1 5.2-3.2 7.5M10 2.5C7.8 4.8 6.8 7.3 6.8 10s1 5.2 3.2 7.5"/>
                </svg>
                <span className="language-current">{active.label}</span>
                <svg className="language-chevron" viewBox="0 0 12 12" aria-hidden>
                    <path d="M3 4.5 6 7.5 9 4.5"/>
                </svg>
            </summary>
            <LanguageLinks current={current} className="drop-menu"/>
        </details>
    );
}
