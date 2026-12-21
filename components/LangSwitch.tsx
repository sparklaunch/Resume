"use client";

import { useEffect, useRef } from "react";
import { languages, type Lang } from "@/data/content";

// 헤더의 언어 선택 메뉴. 바깥을 누르거나 Esc를 누르면 닫힙니다.
export default function LangSwitch({ current, label }: { current: Lang; label: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const active = languages.find((l) => l.lang === current)!;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onPointer = (e: PointerEvent) => {
      if (el.open && !el.contains(e.target as Node)) el.open = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && el.open) {
        el.open = false;
        el.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <details className="lang" ref={ref}>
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
      <ul className="lang-menu">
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
    </details>
  );
}
