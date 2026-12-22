"use client";

import { useRef } from "react";
import type { Content, Lang } from "@/data/content";
import { LangLinks } from "@/components/LangSwitch";
import { useDismiss } from "@/components/useDismiss";

// 좁은 화면(980px 이하)의 섹션 메뉴. 560px 이하에서는 언어 선택도 이 안에 들어갑니다.
export default function NavMenu({ current, ui }: { current: Lang; ui: Content["ui"] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useDismiss(ref);

  return (
    <details className="drop nav-menu" ref={ref}>
      <summary aria-label={ui.menuLabel}>
        <svg className="nav-menu-icon" viewBox="0 0 20 20" aria-hidden>
          <path d="M3.5 6h13M3.5 10h13M3.5 14h13" />
        </svg>
      </summary>
      <div className="drop-menu">
        <ul>
          {ui.nav.map((n) => (
            <li key={n.href}>
              <a href={n.href}>{n.label}</a>
            </li>
          ))}
        </ul>
        <LangLinks current={current} className="nav-menu-langs" label={ui.langLabel} />
      </div>
    </details>
  );
}
