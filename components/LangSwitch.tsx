"use client";

import { useRef } from "react";
import { languages, type Lang } from "@/data/content";
import { useDismiss } from "@/components/useDismiss";

// 언어 목록. 헤더의 언어 메뉴와, 좁은 화면의 섹션 메뉴 안에서 함께 씁니다.
export function LangLinks({ current, className, label }: { current: Lang; className: string; label?: string }) {
  return (
    <ul className={className} aria-label={label}>
      {languages.map((l) => (
        <li key={l.lang}>
          <a
            href={l.href}
            hrefLang={l.hreflang}
            lang={l.hreflang}
            aria-current={l.lang === current ? "page" : undefined}
          >
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

// 헤더의 언어 선택 메뉴
export default function LangSwitch({ current, label }: { current: Lang; label: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useDismiss(ref);
  const active = languages.find((l) => l.lang === current)!;

  return (
    <details className="drop lang" ref={ref}>
      <summary aria-label={`${label}: ${active.label}`}>
        <svg className="lang-globe" viewBox="0 0 20 20" aria-hidden>
          <circle cx="10" cy="10" r="7.5" />
          <path d="M2.5 10h15M10 2.5c2.2 2.3 3.2 4.8 3.2 7.5s-1 5.2-3.2 7.5M10 2.5C7.8 4.8 6.8 7.3 6.8 10s1 5.2 3.2 7.5" />
        </svg>
        <span className="lang-current">{active.label}</span>
        <svg className="lang-chevron" viewBox="0 0 12 12" aria-hidden>
          <path d="M3 4.5 6 7.5 9 4.5" />
        </svg>
      </summary>
      <LangLinks current={current} className="drop-menu" />
    </details>
  );
}
