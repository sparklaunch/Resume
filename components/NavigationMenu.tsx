"use client";

import {useRef} from "react";
import type {Content, Language} from "@/data/content";
import {LanguageLinks} from "@/components/LanguageSwitch";
import {useDismiss} from "@/components/useDismiss";

// 좁은 화면(980px 이하)의 섹션 메뉴. 560px 이하에서는 언어 선택도 이 안에 들어갑니다.
export default function NavigationMenu({current, interfaceText}: {
    current: Language;
    interfaceText: Content["interfaceText"]
}) {
    const detailsReference = useRef<HTMLDetailsElement>(null);
    useDismiss(detailsReference);

    return (
        <details className="drop navigation-menu" ref={detailsReference}>
            <summary aria-label={interfaceText.menuLabel}>
                <svg className="navigation-menu-icon" viewBox="0 0 20 20" aria-hidden>
                    <path d="M3.5 6h13M3.5 10h13M3.5 14h13"/>
                </svg>
            </summary>
            <div className="drop-menu">
                <ul>
                    {interfaceText.navigation.map((item) => (
                        <li key={item.href}>
                            <a href={item.href}>{item.label}</a>
                        </li>
                    ))}
                </ul>
                <LanguageLinks current={current} className="navigation-menu-languages"
                               label={interfaceText.languageLabel}/>
            </div>
        </details>
    );
}
